<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Http\Requests\StoreMessageRequest;
use App\Http\Requests\UpdateMessageRequest;
use App\Notifications\MessageContactNotification;
use App\Helpers\NotificationHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class MessageController extends BasicController
{
    public $model = Message::class;

    public function beforeSave(Request $request): array
    {
        $messages = [
            'name.required' => 'El nombre es obligatorio.',
            'name.string' => 'El nombre debe ser una cadena de texto.',
            'email.email' => 'El correo electrónico debe tener el formato user@domain.com.',
            'email.max' => 'El correo electrónico no debe exceder los 320 caracteres.',
            'subject.required' => 'El asunto es obligatorio.',
            'subject.string' => 'El asunto debe ser una cadena de texto.',
            'description.required' => 'El mensaje es obligatorio.',
            'description.string' => 'El mensaje debe ser una cadena de texto.'
        ];

        // Validación de los datos
        $validatedData = $request->validate([
            'name' => 'required|string',
            'email' => 'nullable|email|max:320',
            'phone' => 'nullable|string',
            'company' => 'nullable|string',
            'ruc' => 'nullable|string|max:11',
            'subject' => 'nullable|string',
            'category' => 'nullable|string',
            'subcategory' => 'nullable|string',
            'machinery' => 'nullable|string',
            'description' => 'nullable|string',
        ], $messages);

        // Si viene prefijo de país, guardarlo junto al teléfono en la BD local para fácil lectura en Admin
        $phonePrefix = trim((string) $request->input('phone_prefix', $request->input('prefijo', '')));
        if (!empty($validatedData['phone']) && !empty($phonePrefix) && !str_starts_with(trim($validatedData['phone']), $phonePrefix)) {
            $validatedData['phone'] = $phonePrefix . ' ' . trim($validatedData['phone']);
        }

        return $validatedData;
    }

    public function afterSave(Request $request, object $jpa, ?bool $isNew)
    {
        // 1. Enviar lead al webhook externo de NGS desde el backend (token oculto en servidor)
        $this->sendToNgsLeadWebhook($request, $jpa);

        // 2. Enviar notificaciones por correo electrónico
        try {
            Log::info('MessageController - Iniciando envío de notificaciones', [
                'message_id' => $jpa->id,
                'email' => $jpa->email,
                'name' => $jpa->name,
                'subject' => $jpa->subject
            ]);

            // Enviar notificación al cliente y al administrador
            NotificationHelper::sendToClientAndAdmin($jpa, new MessageContactNotification($jpa));

            Log::info('MessageController - Notificaciones enviadas exitosamente', [
                'message_id' => $jpa->id
            ]);

        } catch (\Exception $e) {
            Log::error('MessageController - Error enviando notificaciones', [
                'error' => $e->getMessage(),
                'message_id' => $jpa->id ?? 'unknown',
                'trace' => $e->getTraceAsString(),
                'email_settings' => [
                    'mail_host' => config('mail.mailers.smtp.host'),
                    'mail_port' => config('mail.mailers.smtp.port'),
                    'mail_encryption' => config('mail.mailers.smtp.encryption'),
                    'mail_from' => config('mail.from.address'),
                ]
            ]);
            // No lanzamos la excepción para no interrumpir el flujo del guardado
        }
    }

    /**
     * Enviar lead al webhook de NGS en Supabase desde el backend (Laravel)
     */
    private function sendToNgsLeadWebhook(Request $request, object $jpa): void
    {
        try {
            $webhookUrl = config('services.ngs_lead_webhook.url');
            $webhookToken = config('services.ngs_lead_webhook.token');

            if (empty($webhookUrl) || empty($webhookToken)) {
                Log::warning('MessageController - Webhook NGS no configurado (falta URL o token)');
                return;
            }

            $raw = $request->all();
            if (empty($raw) && !empty($request->getContent())) {
                $decoded = json_decode($request->getContent(), true);
                if (is_array($decoded)) {
                    $raw = $decoded;
                }
            }

            // Resolver teléfono (obligatorio para el webhook) y prefijo
            $prefijo = trim((string) ($raw['phone_prefix'] ?? $raw['prefijo'] ?? '+51'));
            $telefono = trim((string) ($raw['telefono'] ?? $raw['phone'] ?? $jpa->phone ?? ''));

            if ($telefono === '') {
                Log::info('MessageController - Webhook NGS omitido porque el lead no incluye teléfono', [
                    'message_id' => $jpa->id ?? null,
                ]);
                return;
            }

            // Si el teléfono ya empieza con el prefijo (ej. "+51 987654321"), separar el número limpio
            if ($prefijo !== '' && str_starts_with($telefono, $prefijo)) {
                $telefono = trim(substr($telefono, strlen($prefijo)));
            }

            // Resolver nombre y apellido por separado
            $nombre = trim((string) ($raw['first_name'] ?? $raw['nombre'] ?? ''));
            $apellido = trim((string) ($raw['last_name'] ?? $raw['apellido'] ?? ''));

            if ($nombre === '' && !empty($jpa->name)) {
                $parts = preg_split('/\s+/', trim((string) $jpa->name), 2);
                $nombre = $parts[0] ?? '';
                $apellido = $parts[1] ?? '';
            }

            // Construir campo extra con cualquier campo adicional del formulario
            $extra = is_array($raw['extra'] ?? null) ? $raw['extra'] : [];
            foreach (['subject', 'ruc', 'category', 'subcategory', 'machinery'] as $extraField) {
                if (!empty($jpa->{$extraField}) && !isset($extra[$extraField])) {
                    $extra[$extraField] = $jpa->{$extraField};
                }
            }

            // Leer cookies _fbc y _fbp con fallback desde la request HTTP
            $fbc = (string) ($raw['fbc'] ?? $request->cookie('_fbc') ?? '');
            $fbp = (string) ($raw['fbp'] ?? $request->cookie('_fbp') ?? '');

            $payload = [
                'nombre' => $nombre,
                'apellido' => $apellido,
                'prefijo' => $prefijo !== '' ? $prefijo : '+51',
                'telefono' => $telefono,
                'correo' => (string) ($raw['correo'] ?? $jpa->email ?? ''),
                'empresa' => (string) ($raw['empresa'] ?? $jpa->company ?? ''),
                'mensaje' => (string) ($raw['mensaje'] ?? $jpa->description ?? ''),
                'pagina' => (string) ($raw['pagina'] ?? $raw['page_url'] ?? $request->headers->get('referer') ?? ''),
                'extra' => (object) $extra,
                'utm_source' => (string) ($raw['utm_source'] ?? ''),
                'utm_medium' => (string) ($raw['utm_medium'] ?? ''),
                'utm_campaign' => (string) ($raw['utm_campaign'] ?? ''),
                'utm_content' => (string) ($raw['utm_content'] ?? ''),
                'utm_term' => (string) ($raw['utm_term'] ?? ''),
                'fbclid' => (string) ($raw['fbclid'] ?? ''),
                'gclid' => (string) ($raw['gclid'] ?? ''),
                'fbc' => $fbc,
                'fbp' => $fbp,
            ];

            $response = Http::withHeaders([
                'Content-Type' => 'application/json',
                'Accept' => 'application/json',
            ])
                ->withToken($webhookToken)
                ->timeout(10)
                ->post($webhookUrl, $payload);

            if ($response->successful()) {
                Log::info('MessageController - Lead enviado correctamente al webhook NGS', [
                    'message_id' => $jpa->id ?? null,
                    'status' => $response->status(),
                ]);
            } else {
                Log::warning('MessageController - El webhook NGS respondió con error', [
                    'message_id' => $jpa->id ?? null,
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);
            }
        } catch (\Throwable $e) {
            Log::error('MessageController - Excepción al enviar lead al webhook NGS', [
                'message_id' => $jpa->id ?? null,
                'error' => $e->getMessage(),
            ]);
        }
    }
}
