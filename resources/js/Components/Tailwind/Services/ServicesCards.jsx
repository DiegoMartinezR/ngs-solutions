import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ArrowRight, ShieldCheck, Loader2, ChevronRight, ChevronLeft } from "lucide-react";
import CardServiceNgs from "./Components/CardServiceNgs";

/**
 * ServicesCards — Sección interactiva de Soluciones y Servicios EAS / NGS Solutions.
 * Muestra un carrusel Swiper de cards con recorte notch curvo y gradiente oceánico profundo.
 * Al hacer click en cualquier tarjeta, redirige directamente a la URL específica del servicio.
 */
const ServicesCards = ({
    items = [],
    servicesList: propServicesList = null,
    data = {},
    trataments = null,
    generals = [],
    isMobile: propIsMobile = null,
    FormattedText = null,
    ScrollReveal = null,
    onClickTracking = null,
}) => {
    const [fetchedServices, setFetchedServices] = useState([]);
    const [loading, setLoading] = useState(false);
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
            slug: "sistemas-antihurto-eas",
            title: "Sistemas Antihurto EAS",
            name: "Sistemas Antihurto EAS",
            summary: "Antenas de detección acústico-magnéticas (AM) y radiofrecuencia (RF) de máxima cobertura y bajo índice de falsas alarmas.",
            image: null,
        },
        {
            id: "eas-tags",
            slug: "tags-y-etiquetas-de-seguridad",
            title: "Tags y Etiquetas de Seguridad",
            name: "Tags y Etiquetas de Seguridad",
            summary: "Sensores rígidos, etiquetas adhesivas desactivables y lanyards de alta resistencia diseñados para todo tipo de mercancía.",
            image: null,
        },
        {
            id: "cctv-integrado",
            slug: "cctv-y-videovigilancia-analitica",
            title: "CCTV y Videovigilancia Analítica",
            name: "CCTV y Videovigilancia Analítica",
            summary: "Monitoreo en tiempo real con inteligencia artificial, reconocimiento facial y análisis de flujo de clientes.",
            image: null,
        },
        {
            id: "control-acceso",
            slug: "control-de-acceso-y-asistencia",
            title: "Control de Acceso y Asistencia",
            name: "Control de Acceso y Asistencia",
            summary: "Torniquetes, cerraduras biométricas y software de gestión centralizada para personal y visitantes.",
            image: null,
        },
    ];

    const validList = (baseList || []).filter(
        (s) => s && s.visible !== false && s.status !== false
    );

    const servicesList = validList.length > 0 ? validList : (loading ? [] : sampleServices);

    const getServiceTitle = (service) => service?.title || service?.name || "Servicio Especializado";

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

    // Formatter para texto con *highlight* idéntico al estilo ProductsNgs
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

    const handleServiceClick = (service) => {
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

               

                {/* ── Swiper Carousel de Servicios ── */}
                <RevealWrapper direction="up" staggerDelay={0.15}>

                    {/* <button
                        onClick={() => serviceSwiper?.slidePrev()}
                        className="flex absolute -left-2 sm:-left-3 md:-left-5 lg:-left-6 xl:-left-7 top-1/2 mt-10 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#2e515b] text-white border border-white/20 items-center justify-center hover:bg-[#12283a] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer backdrop-blur-sm"
                        aria-label="Anterior equipo"
                    >
                        <ChevronLeft
                            size={18}
                            strokeWidth={2.5}
                            className="sm:w-[22px] sm:h-[22px] text-white group-hover:-translate-x-0.5 transition-transform duration-300"
                        />
                    </button>

                    <button
                        onClick={() => serviceSwiper?.slideNext()}
                        className="flex absolute -right-2 sm:-right-3 md:-right-5 lg:-right-6 xl:-right-7 top-1/2 mt-10 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#2e515b] text-white border border-white/20 items-center justify-center  hover:bg-[#12283a] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer backdrop-blur-sm"
                        aria-label="Siguiente equipo"
                    >
                        <ChevronRight
                            size={18}
                            strokeWidth={2.5}
                            className="sm:w-[22px] sm:h-[22px] text-white group-hover:translate-x-0.5 transition-transform duration-300"
                        />
                    </button> */}

                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={isMobile ? 20 : 40}
                        slidesPerView={1}
                        centeredSlides={isMobile}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        breakpoints={{
                            640: { slidesPerView: 1, spaceBetween: 28 },
                            768: { slidesPerView: 2, spaceBetween: 32 },
                            1024: { slidesPerView: 3, spaceBetween: 40 },
                            1280: { slidesPerView: 3, spaceBetween: 48 },
                        }}
                        className="pb-4 "
                    >
                        {servicesList.map((service, idx) => (
                            <SwiperSlide key={service.id || idx} className="h-auto">
                                <CardServiceNgs
                                    service={{
                                        ...service,
                                        title: getServiceTitle(service),
                                    }}
                                    onClick={() => handleServiceClick(service)}
                                    notchFill="#ffffff"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </RevealWrapper>
            </div>
        </section>
    );
};

export default ServicesCards;
