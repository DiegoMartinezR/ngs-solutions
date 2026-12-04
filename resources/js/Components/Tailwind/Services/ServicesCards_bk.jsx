import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";
import TextWithHighlight from "../../../Utils/TextWithHighlight";
import CardServiceNgs from "./Components/CardServiceNgs";

/**
 * ServicesCards — Sección interactiva dual para Soluciones y Servicios EAS / NGS.
 * Modo 1: Carrusel Swiper de cards con recorte notch curvo y gradiente oceánico profundo.
 * Modo 2: Vista de detalle expandida de alta gama con navegación lateral, listado de características y botón de cotización.
 * Soporta inyección vía CMS (props `items` y `data`) y fetch automático desde el módulo de servicios de Laravel si se monta de forma independiente.
 */
const ServicesCards = ({
    items = [],
    servicesList: propServicesList = null,
    data = {},
    trataments = null,
    generals = [],
    isMobile: propIsMobile = null,
    scrollToTop = null,
    FormattedText = null,
    ScrollReveal = null,
    onClickTracking = null,
}) => {
    const [fetchedServices, setFetchedServices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeServiceIdx, setActiveServiceIdx] = useState(0);
    const [selectedServiceIdx, setSelectedServiceIdx] = useState(null);
    const [isMobileScreen, setIsMobileScreen] = useState(false);

    // Detección responsiva de pantalla móvil si no se pasa por prop
    useEffect(() => {
        const checkMobile = () => setIsMobileScreen(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const isMobile = propIsMobile !== null ? propIsMobile : isMobileScreen;

    // Obtener lista base de servicios desde props (items de CMS o servicesList directo)
    const rawServices = propServicesList || (items && items.length > 0 ? items : null);

    // Si no se pasaron items por props, jalar la data del módulo de servicios vía API
    useEffect(() => {
        if (!rawServices || rawServices.length === 0) {
            let isMounted = true;
            setLoading(true);

            fetch("/api/services/paginate", {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    isLoading: false,
                    requireTotalCount: false,
                    take: 50,
                    skip: 0,
                    filter: [
                        ["status", "=", true],
                        "and",
                        ["visible", "=", true],
                    ],
                }),
            })
                .then((res) => {
                    if (!res.ok) throw new Error("Error fetching services");
                    return res.json();
                })
                .then((json) => {
                    if (isMounted) {
                        const list = json?.data || json?.result?.data || (Array.isArray(json) ? json : []);
                        setFetchedServices(list);
                    }
                })
                .catch(() => {
                    // Intento de fallback a /services/categories o /api/services
                    fetch("/api/services")
                        .then((r) => r.json())
                        .then((res) => {
                            if (isMounted) {
                                const list = res?.data || (Array.isArray(res) ? res : []);
                                setFetchedServices(list);
                            }
                        })
                        .catch((err) => {
                            console.warn("No se pudieron cargar servicios desde la API:", err);
                        });
                })
                .finally(() => {
                    if (isMounted) setLoading(false);
                });

            return () => {
                isMounted = false;
            };
        }
    }, [rawServices]);

    // Combinar y normalizar la lista de servicios activos
    const baseList = rawServices && rawServices.length > 0 ? rawServices : fetchedServices;

    // Servicios de muestra en caso de que la BD aún no tenga registros cargados
    const sampleServices = [
        {
            id: "eas-antenas",
            title: "Sistemas Antihurto EAS",
            name: "Sistemas Antihurto EAS",
            summary: "Antenas de detección acústico-magnéticas (AM) y radiofrecuencia (RF) de máxima cobertura y bajo índice de falsas alarmas.",
            description: "Protección perimetral inteligente para tiendas por departamento, boutiques y farmacias con tecnología EAS de vanguardia.",
            image: null,
            characteristics: [
                "Cobertura de pasillos de hasta 2.40 metros",
                "Integración visual discreta en accesos",
                "Filtro digital avanzado contra falsas alarmas",
                "Soporte y calibración postventa garantizada",
            ],
        },
        {
            id: "eas-tags",
            title: "Tags y Etiquetas de Seguridad",
            name: "Tags y Etiquetas de Seguridad",
            summary: "Sensores rígidos, etiquetas adhesivas desactivables y lanyards de alta resistencia diseñados para todo tipo de mercancía.",
            description: "Gama completa de consumibles y protecciones reutilizables que aseguran prendas textiles, botellas, cosméticos y electrónica.",
            image: null,
            characteristics: [
                "Mecanismos de cierre super lock y clutch magnético",
                "Compatibles con tecnologías RF 8.2MHz y AM 58KHz",
                "Etiquetas barcode y transparentes para cosméticos",
                "Desactivadores y desacopladores ergonómicos",
            ],
        },
        {
            id: "cctv-integrado",
            title: "CCTV y Videovigilancia Analítica",
            name: "CCTV y Videovigilancia Analítica",
            summary: "Monitoreo en tiempo real con inteligencia artificial, reconocimiento facial y análisis de flujo de clientes.",
            description: "Sistemas de cámaras IP de alta resolución integradas con mapas de calor y auditoría de eventos de caja y almacén.",
            image: null,
            characteristics: [
                "Resolución 4K ultra HD con visión nocturna",
                "Analítica de comportamiento y detección de merodeo",
                "Visualización remota multiplataforma en tiempo real",
                "Almacenamiento seguro local y en la nube",
            ],
        },
        {
            id: "control-acceso",
            title: "Control de Acceso y Asistencia",
            name: "Control de Acceso y Asistencia",
            summary: "Torniquetes, cerraduras biométricas y software de gestión centralizada para personal y visitantes.",
            description: "Soluciones seguras para áreas restringidas, tesorería y control de inventarios críticos.",
            image: null,
            characteristics: [
                "Validación biométrica por rostro, huella y tarjeta RFID",
                "Reportes automatizados de asistencia y puntualidad",
                "Integración con sistemas de nómina y RRHH",
                "Bloqueo anti-retorno y apertura de emergencia",
            ],
        },
    ];

    const validList = (baseList || []).filter(
        (s) => s && s.visible !== false && s.status !== false
    );

    const servicesList = validList.length > 0 ? validList : (loading ? [] : sampleServices);

    // Helpers de formateo
    const getServiceTitle = (service) => service?.title || service?.name || "Servicio Especializado";
    
    const getServiceDescription = (service) =>
        service?.description ||
        service?.summary ||
        service?.short_description ||
        "Solución tecnológica integral orientada a la protección de activos y optimización operativa.";

    const getCharacteristics = (service) => {
        if (!service) return [];
        if (Array.isArray(service.characteristics)) {
            return service.characteristics
                .map((c) => (typeof c === "string" ? c : c.feature || c.name || c.title || c.description || ""))
                .filter(Boolean);
        }
        if (Array.isArray(service.features)) {
            return service.features
                .map((f) => (typeof f === "string" ? f : f.feature || f.name || f.title || f.description || ""))
                .filter(Boolean);
        }
        if (typeof service.characteristics === "string") {
            try {
                const parsed = JSON.parse(service.characteristics);
                if (Array.isArray(parsed)) return parsed.map((c) => (typeof c === "string" ? c : c.feature || c.name || ""));
            } catch (e) {
                return service.characteristics.split("\n").map((s) => s.trim()).filter(Boolean);
            }
        }
        if (typeof service.features === "string") {
            return service.features.split("\n").map((s) => s.trim()).filter(Boolean);
        }
        return [];
    };

    const getImageUrl = (service) => {
        if (!service) return "/api/cover/thumbnail/null";
        const img = service.image || service.background_image || service.banner || service.img;
        if (!img) return "/api/cover/thumbnail/null";
        if (
            img.startsWith("http://") ||
            img.startsWith("https://") ||
            img.startsWith("/api/") ||
            img.startsWith("/storage/")
        ) {
            return img;
        }
        return `/api/services/media/${img}`;
    };

    // Componente de revelado animado con soporte para ScrollReveal personalizado o motion.div
    const RevealWrapper =
        ScrollReveal ||
        (({ children, className = "", direction = "up", delay = 0, staggerDelay = 0.15 }) => (
            <motion.div
                initial={{ opacity: 0, y: direction === "up" ? 25 : direction === "down" ? -25 : 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay, ease: "easeOut" }}
                className={className}
            >
                {children}
            </motion.div>
        ));

    // Formatter for title text with *highlight* matching brand color (#60a9be) from ProductsNgs
    const renderTitle = (text) => {
        if (FormattedText) {
            return <FormattedText text={text} boldClassName="font-bold text-[#60a9be] font-title" />;
        }
        if (!text) {
            return (
                <>
                    Soluciones y servicios{" "}
                    <span className="font-bold text-[#60a9be] font-title">
                        EAS
                    </span>
                </>
            );
        }

        const parts = text.split(/(\*[^*]+\*)/g);
        return parts.map((part, index) => {
            if (part.startsWith("*") && part.endsWith("*")) {
                return (
                    <span key={index} className="font-bold text-[#60a9be] font-title">
                        {part.slice(1, -1)}
                    </span>
                );
            }
            return <React.Fragment key={index}>{part}</React.Fragment>;
        });
    };

    // Manejo de cotización / contacto
    const handleQuoteAction = (e, service) => {
        e.preventDefault();
        if (typeof scrollToTop === "function") {
            scrollToTop();
            return;
        }

        // Si hay asesor de WhatsApp en generals, abrir enlace directo
        const phone =
            generals?.find((g) => g.correlative === "phone_whatsapp" || g.correlative === "whatsapp")?.description ||
            generals?.find((g) => g.correlative === "phone_whatsapp" || g.correlative === "whatsapp")?.value;

        if (phone) {
            const cleanPhone = String(phone).replace(/[^0-9]/g, "");
            const title = getServiceTitle(service);
            const msg = `Hola NGS Solutions, deseo solicitar cotización para el servicio: ${title}`;
            window.open(`https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(msg)}`, "_blank");
            return;
        }

        // Fallback: desplazamiento suave al formulario de contacto
        const contactSection = document.getElementById("contacto") || document.getElementById("contact");
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        } else {
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        }
    };

    const handleServiceSelect = (service, idx) => {
        setActiveServiceIdx(idx);
        setSelectedServiceIdx(idx);
        if (typeof onClickTracking === "function") {
            onClickTracking(service);
        }
    };

    if (loading && servicesList.length === 0) {
        return (
            <section className="py-20 flex items-center justify-center bg-white">
                <div className="flex items-center gap-3 text-[#19354d]">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    <span className="font-medium text-sm">Cargando servicios y soluciones...</span>
                </div>
            </section>
        );
    }

    if (!servicesList || servicesList.length === 0) return null;

    const sectionId = data?.element_id || "sectores";
    const sectionTitle = data?.title || trataments?.title || "Soluciones y servicios *EAS*";
    const sectionSubtitle = data?.subtitle || data?.badge || trataments?.subtitle;
    const sectionDescription = data?.description || trataments?.description;
    const buttonText = data?.button_text || trataments?.button_text || "Ver todos los servicios";
    const buttonLink = data?.button_link || trataments?.button_link || "/servicios";

    return (
        <section
            id={sectionId}
            className={`pt-4 pb-12 px-[5%] relative w-full overflow-hidden bg-white ${data?.class || ""}`}
        >
            <div className="max-w-[1400px] mx-auto relative z-10 outline-none focus:outline-none">
                {/* ── Section Header (Estilo unificado con ProductsNgs) ── */}
                <RevealWrapper
                    direction="up"
                    staggerDelay={0.15}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12"
                >
                    <div className="max-w-3xl">
                        {sectionSubtitle && (
                            <span className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#19354d]/10 text-[#19354d] font-semibold text-xs uppercase tracking-wider rounded-full mb-3 border border-[#19354d]/20">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#19354d]" />
                                {sectionSubtitle}
                            </span>
                        )}
                        <h2 className="font-title text-4xl md:text-5xl 3xl:text-[53px] 4xl:text-6xl font-bold text-[#2e515b] tracking-tight leading-tight">
                            {renderTitle(sectionTitle)}
                        </h2>
                        {sectionDescription && (
                            <p className="text-gray-500 text-base sm:text-lg font-light leading-relaxed mt-2.5">
                                {sectionDescription}
                            </p>
                        )}
                    </div>

                    {buttonText && (
                        <a
                            href={buttonLink}
                            className="group inline-flex items-center justify-center gap-2 px-7 py-3 lg:py-4 rounded-full bg-[#d57748] hover:bg-[#bf6537] text-white transition-all duration-300 text-lg 3xl:text-lg 4xl:text-xl font-medium !tracking-normal !leading-none shrink-0 self-start sm:self-auto"
                        >
                            <span>{buttonText}</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    )}
                </RevealWrapper>

                {/* Service Cards Grid / Detail View */}
                <AnimatePresence mode="wait">
                    {selectedServiceIdx === null ? (
                        <motion.div
                            key="cards-grid"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            <RevealWrapper direction="up" staggerDelay={0.15}>
                                {/* Swiper Carousel - 3 items on desktop */}
                                <Swiper
                                    modules={[Autoplay]}
                                    spaceBetween={isMobile ? 20 : 40}
                                    slidesPerView={1.1}
                                    centeredSlides={isMobile}
                                    autoplay={{ delay: 5000, disableOnInteraction: true }}
                                    breakpoints={{
                                        640: { slidesPerView: 1.5, spaceBetween: 28 },
                                        768: { slidesPerView: 2.2, spaceBetween: 32 },
                                        1024: { slidesPerView: 3, spaceBetween: 40 },
                                        1280: { slidesPerView: 3, spaceBetween: 48 },
                                    }}
                                    className="pb-4 !overflow-visible"
                                >
                                    {servicesList.map((service, idx) => (
                                        <SwiperSlide key={service.id || idx} className="h-auto">
                                            <CardServiceNgs
                                                service={{
                                                    ...service,
                                                    title: getServiceTitle(service),
                                                }}
                                                onClick={() => handleServiceSelect(service, idx)}
                                                notchFill="#ffffff"
                                            />
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </RevealWrapper>
                        </motion.div>
                    ) : (
                        /* Detail Carousel View */
                        <motion.div
                            key="detail-view"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            {/* Back Button */}
                            <button
                                type="button"
                                onClick={() => setSelectedServiceIdx(null)}
                                className="inline-flex items-center gap-2.5 mb-6 px-3.5 py-1.5 -ml-3.5 rounded-full text-[#19354d] hover:text-[#0f2434] hover:bg-[#19354d]/10 font-medium text-[15.5px] transition-all duration-200 group cursor-pointer"
                            >
                                <ArrowLeft
                                    size={20}
                                    strokeWidth={2.2}
                                    className="group-hover:-translate-x-1.5 transition-transform duration-200"
                                />
                                <span>Volver a soluciones</span>
                            </button>

                            <div className="relative w-full">
                                {/* Left Navigation Button */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        const newIdx = (activeServiceIdx - 1 + servicesList.length) % servicesList.length;
                                        setActiveServiceIdx(newIdx);
                                        if (typeof onClickTracking === "function") {
                                            onClickTracking(servicesList[newIdx]);
                                        }
                                    }}
                                    className="flex absolute left-2 md:-left-8 lg:-left-14 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#19354d] text-white items-center justify-center shadow-[0_4px_18px_rgba(25,53,77,0.35)] hover:bg-[#12283a] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
                                    aria-label="Anterior solución"
                                >
                                    <ArrowLeft
                                        size={22}
                                        strokeWidth={2.2}
                                        className="text-white group-hover:-translate-x-0.5 transition-transform duration-300"
                                    />
                                </button>

                                {/* Right Navigation Button */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        const newIdx = (activeServiceIdx + 1) % servicesList.length;
                                        setActiveServiceIdx(newIdx);
                                        if (typeof onClickTracking === "function") {
                                            onClickTracking(servicesList[newIdx]);
                                        }
                                    }}
                                    className="flex absolute right-2 md:-right-8 lg:-right-14 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-13 md:h-13 rounded-full bg-[#19354d] text-white items-center justify-center shadow-[0_4px_18px_rgba(25,53,77,0.35)] hover:bg-[#12283a] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
                                    aria-label="Siguiente solución"
                                >
                                    <ArrowRight
                                        size={22}
                                        strokeWidth={2.2}
                                        className="text-white group-hover:translate-x-0.5 transition-transform duration-300"
                                    />
                                </button>

                                <div className="relative h-[560px] sm:h-[600px] lg:h-[620px] w-full flex items-center justify-center perspective-1000 px-2 sm:px-4 md:px-8">
                                    <AnimatePresence mode="popLayout">
                                        {servicesList.map((service, idx) => {
                                            if (idx !== activeServiceIdx) return null;
                                            const characteristics = getCharacteristics(service);
                                            const srvTitle = getServiceTitle(service);
                                            const srvDesc = getServiceDescription(service);

                                            return (
                                                <motion.div
                                                    key={service.id || idx}
                                                    initial={{
                                                        opacity: 0,
                                                        x: 200,
                                                        scale: 0.9,
                                                        filter: "blur(20px)",
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        x: 0,
                                                        scale: 1,
                                                        filter: "blur(0px)",
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        x: -200,
                                                        scale: 0.9,
                                                        filter: "blur(20px)",
                                                    }}
                                                    transition={{
                                                        duration: 0.5,
                                                        ease: "circOut",
                                                    }}
                                                    className="absolute inset-0 w-full h-full"
                                                >
                                                    <div className="bg-white/90 backdrop-blur-3xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-slate-100 rounded-[30px] md:rounded-[40px] overflow-hidden w-full h-full flex flex-col lg:flex-row relative group">
                                                        {/* Placa decorativa de seguridad / autenticidad */}
                                                        <div className="hidden absolute right-6 bottom-6 opacity-30 pointer-events-none select-none">
                                                            <img
                                                                src="/assets/img/seguridad.webp"
                                                                className="w-44 object-contain"
                                                                alt="Placa de Seguridad NGS"
                                                                onError={(e) => {
                                                                    e.target.style.display = "none";
                                                                }}
                                                            />
                                                        </div>

                                                        {/* Image half */}
                                                        <div className="w-full lg:w-1/2 h-[220px] sm:h-[280px] lg:h-full shrink-0 relative overflow-hidden bg-slate-900">
                                                            <img
                                                                src={getImageUrl(service)}
                                                                alt={srvTitle}
                                                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                                                onError={(e) => {
                                                                    if (service.image && !e.target.src.includes("/storage/images/service/")) {
                                                                        e.target.src = `/storage/images/service/${service.image}`;
                                                                    } else {
                                                                        e.target.src = "/api/cover/thumbnail/null";
                                                                    }
                                                                }}
                                                            />
                                                            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent lg:hidden" />
                                                        </div>

                                                        {/* Content half */}
                                                        <div className="w-full lg:w-1/2 p-6 sm:p-8 md:p-10 lg:p-14 flex flex-col justify-center overflow-y-auto">
                                                            <h3 className="font-title font-brinnan text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-3 sm:mb-4 md:mb-5 leading-tight">
                                                                {srvTitle}
                                                            </h3>
                                                            <p className="text-gray-600 text-sm sm:text-base md:text-lg font-light leading-relaxed mb-6 sm:mb-8">
                                                                {srvDesc}
                                                            </p>

                                                            {characteristics.length > 0 && (
                                                                <div className="space-y-3 mb-8">
                                                                    {characteristics.map((char, i) => (
                                                                        <div
                                                                            key={i}
                                                                            className="flex items-start gap-3"
                                                                        >
                                                                            <CheckCircle2
                                                                                size={18}
                                                                                className="text-primary mt-0.5 shrink-0"
                                                                            />
                                                                            <span className="text-gray-700 font-medium text-sm">
                                                                                {char}
                                                                            </span>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}

                                                            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={(e) => handleQuoteAction(e, service)}
                                                                    className="bg-[#19354d] hover:bg-[#12283a] uppercase text-white px-8 py-4 rounded-full font-semibold hover:scale-105 duration-300 transition-all w-max text-xs sm:text-sm tracking-wide shadow-md flex items-center gap-2 cursor-pointer"
                                                                >
                                                                    <span>Solicitar Cotización</span>
                                                                    <ArrowRight size={16} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default ServicesCards;
