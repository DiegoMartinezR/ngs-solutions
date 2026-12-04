import React from "react";
import { ArrowRight } from "lucide-react";
import { resolveSystemAsset } from "./bannerUtils";

/**
 * BannerNGSLeft — Componente de banner para NGS Solutions con contenido alineado a la izquierda.
 * Recrea fielmente el diseño de la imagen:
 * - Lado izquierdo: Título corporativo en azul pizarra oscuro, descripción y doble botón de acción (CTA principal + enlace secundario).
 * - Ondas orgánicas fluidas en tonos celestes y blanco puro que se integran con la fotografía.
 * - Lado derecho: Fotografía de alta fidelidad de tienda retail con antenas antihurto EAS luminosas.
 */
const BannerNGSLeft = ({ data = {}, generals = [] }) => {
    const {
        title = "Protege tu tienda con soluciones EAS inteligentes",
        description = "Optimiza la seguridad de tu operación con tecnología antihurto, soporte especializado e implementación a medida.",
        button_text = "Solicitar demostración",
        button_link = "/contacto",
        secondary_button_text = "Hablar con un asesor",
        secondary_button_link,
        background,
        image,
        class: customClass = "",
        class_title = "",
        class_description = "",
        class_button = "",
    } = data;

    // Helper to format title with highlighted words (*text*) matching brand palette
    const renderTitle = (text) => {
        if (!text) return null;
        const parts = text.split(/(\*[^*]+\*)/g);
        return parts.map((part, index) => {
            if (part.startsWith("*") && part.endsWith("*")) {
                return (
                    <span key={index} className="font-bold text-[#60a9be]">
                        {part.slice(1, -1)}
                    </span>
                );
            }
            return <React.Fragment key={index}>{part}</React.Fragment>;
        });
    };

    // Resolve store background photo with default fallback
    const rawBackground = background || image;
    const backgroundUrl = rawBackground
        ? resolveSystemAsset(rawBackground)
        : "/assets/img/banners/banner_ngs_left.png";

    // Resolve secondary link (WhatsApp or contact)
    const whatsappGeneral = Array.isArray(generals)
        ? generals.find((g) => g?.correlative === "phone_whatsapp" || g?.name === "WhatsApp")
        : null;
    const defaultWhatsappLink = whatsappGeneral?.description
        ? `https://wa.me/${whatsappGeneral.description.replace(/\D/g, "")}`
        : "/contacto";
    const finalSecondaryLink = secondary_button_link || defaultWhatsappLink;

    return (
        <section
            id={data?.element_id || "banner-left"}
            className={`w-full relative overflow-hidden bg-[#F4F9FD] select-none min-h-[450px] sm:min-h-[450px] md:min-h-[480px] lg:min-h-[480px] xl:min-h-[550px] flex items-center mt-16 -mb-16 md:-mb-24 ${customClass}`}
        >
            {/* 1. Fotografía de fondo de tienda retail a pantalla completa anclada a la derecha */}
            <div className="absolute inset-0 z-0">
                <img
                    src={backgroundUrl}
                    alt={title || "Banner NGS Solutions"}
                    className="w-full h-full object-cover object-right"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/assets/img/banners/banner_ngs_left.png";
                    }}
                />
            </div>

            {/* 2. Capas de textura y desvanecido orgánico en el centro (Desktop y Tablet horizontal) */}
            <div className="absolute inset-0 z-10 pointer-events-none hidden md:block overflow-hidden">
                {/* Ondas orgánicas de marca NGS en degradados basados en #F4F9FD y celestes suaves */}
                <svg
                    viewBox="0 0 1440 600"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="waveIceAura" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#DFEEF7" stopOpacity="0.95" />
                            <stop offset="70%" stopColor="#E9F4FB" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="#E9F4FB" stopOpacity="0" />
                        </linearGradient>

                        <linearGradient id="waveSkySoft" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#E8F3FA" stopOpacity="0.95" />
                            <stop offset="75%" stopColor="#EEF7FC" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#EEF7FC" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* Onda exterior celeste suave (se adentra sutilmente hacia la tienda) */}
                    <path
                        d="M 0,0 L 760,0 C 850,140 810,260 710,335 C 640,405 730,515 820,600 L 0,600 Z"
                        fill="url(#waveIceAura)"
                    />

                    {/* Onda intermedia azul cielo tenue */}
                    <path
                        d="M 0,0 L 710,0 C 790,135 750,255 665,330 C 600,400 680,510 765,600 L 0,600 Z"
                        fill="url(#waveSkySoft)"
                    />

                    {/* Onda principal en el color base #F4F9FD */}
                    <path
                        d="M 0,0 L 650,0 C 720,135 680,260 610,330 C 550,400 625,515 700,600 L 0,600 Z"
                        fill="#F4F9FD"
                    />
                </svg>

                {/* Desvanecido fotográfico central con #F4F9FD (smooth feathering hacia la foto) */}
                <div
                    className="absolute inset-y-0 left-0 w-full pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(90deg, #F4F9FD 0%, #F4F9FD 38%, rgba(244, 249, 253, 0.98) 44%, rgba(244, 249, 253, 0.85) 49%, rgba(244, 249, 253, 0.48) 55%, rgba(244, 249, 253, 0.12) 62%, rgba(244, 249, 253, 0) 68%)",
                    }}
                />

                {/* Textura sutil corporativa NGS Solutions en marca de agua */}
                <div
                    className="absolute top-0 left-[22%] w-[420px] h-[340px] pointer-events-none opacity-[0.14] mix-blend-multiply bg-no-repeat bg-contain"
                    style={{
                        backgroundImage: "url('/assets/img/textura.svg')",
                        filter: "blur(0.5px)",
                    }}
                />
            </div>

            {/* Overlay responsivo para pantallas móviles y tablets pequeñas con #F4F9FD */}
            <div
                className="absolute inset-0 z-10 md:hidden pointer-events-none"
                style={{
                    background:
                        "linear-gradient(90deg, #F4F9FD 0%, rgba(244, 249, 253, 0.98) 55%, rgba(244, 249, 253, 0.88) 75%, rgba(244, 249, 253, 0.35) 100%)",
                }}
            />

            {/* 3. Contenedor de contenido alineado dentro del ancho estándar del sitio */}
            <div className="relative z-20 w-full max-w-[1440px] mx-auto px-[5%] pb-12 sm:pb-16 md:pb-20 flex items-center">
                <div className="w-full md:w-[60%] lg:w-[50%] xl:w-[46%] flex flex-col items-start justify-center text-left">
                    {/* Título Principal */}
                    <h2
                        className={`font-title normal-case text-4xl xl:text-5xl font-bold text-[#0f3542] tracking-tight leading-[1.14] mb-4 sm:mb-5 ${class_title}`}
                    >
                        {renderTitle(title)}
                    </h2>

                    {/* Descripción */}
                    {description && (
                        <p
                            className={`text-base sm:text-lg lg:text-[17px] xl:text-[18px] text-[#56717e] font-normal leading-relaxed mb-4 max-w-xl ${class_description}`}
                        >
                            {description}
                        </p>
                    )}

                    {/* Fila de Botones de Acción (Dual CTA) */}
                    <div className="flex flex-wrap items-center gap-5 sm:gap-7 pt-1">
                        {/* Botón Principal (Pill Teal): Solicitar demostración */}
                        {button_text && (
                            <a
                                href={button_link || "/contacto"}
                                className={`group inline-flex items-center justify-center gap-2 px-7 py-3 lg:py-4 rounded-full bg-[#d57748] hover:bg-[#bf6537] text-white transition-all duration-300 text-lg 3xl:text-lg 4xl:text-xl font-medium !tracking-normal !leading-none shrink-0 self-start sm:self-auto ${class_button}`}
                            >
                                <span>{button_text}</span>
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                        )}

                        {/* Enlace Secundario subrayado: Hablar con un asesor */}
                        {secondary_button_text && (
                            <a
                                href={finalSecondaryLink}
                                target={finalSecondaryLink.startsWith("http") ? "_blank" : "_self"}
                                rel={finalSecondaryLink.startsWith("http") ? "noopener noreferrer" : undefined}
                                className="text-[#4a8b9a] hover:text-[#2d6370] font-medium text-sm sm:text-base border-b border-[#4a8b9a] hover:border-[#2d6370] pb-0.5 transition-all duration-200 inline-flex items-center"
                            >
                                {secondary_button_text}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BannerNGSLeft;
