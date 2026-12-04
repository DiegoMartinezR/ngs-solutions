import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

/**
 * IndicatorNgs — Indicadores dinámicos modernos de alta fidelidad para NGS Solutions.
 * Estilo de tarjetas limpias blancas con bordes suaves, badges circulares en azul hielo,
 * métricas en tipografía destacada y soporte completo para data dinámica de BD.
 */
const IndicatorNgs = ({ items = [], data = {} }) => {
    // 4 High-fidelity proposal vector icons
    const proposalSvgIcons = [
        { src: "/assets/img/escudo.svg", alt: "Escudo y Protección" },
        { src: "/assets/img/ubicacion.svg", alt: "Ubicación y Cobertura" },
        { src: "/assets/img/precision.svg", alt: "Precisión y Detección" },
        { src: "/assets/img/soporte.svg", alt: "Soporte Especializado" },
    ];

    // Fallback indicators matching EAS security metrics
    const fallbackIndicators = [
        {
            name: "+10 Años Protegiendo Negocios",
            description: "Trayectoria y compromiso en la reducción de pérdidas para el sector retail.",
        },
        {
            name: "+500 Soluciones Instaladas",
            description: "Implementaciones exitosas de sistemas antihurto y seguridad electrónica a nivel nacional.",
        },
        {
            name: "99.8% de Precisión en Detección",
            description: "Tecnología EAS de alta fidelidad con la menor tasa de falsas alarmas del mercado.",
        },
        {
            name: "100% Cobertura y Soporte",
            description: "Acompañamiento especializado, asistencia continua y repuestos originales postventa.",
        },
    ];

    // Filter valid active items from DB
    const validItems = (items || []).filter(
        (item) =>
            item &&
            item.visible !== false &&
            item.visible !== 0 &&
            item.status !== 0 &&
            item.name &&
            item.name.trim() !== "."
    );

    const indicatorsList =
        validItems.length > 0
            ? [...validItems].sort((a, b) => (a.order_index || 0) - (b.order_index || 0))
            : fallbackIndicators;

    if (!indicatorsList || indicatorsList.length === 0) return null;

    // Helper to render icon: uses dynamic symbol image if present, or fallback proposal SVG
    const renderIcon = (ind, index) => {
        const fallback = proposalSvgIcons[index % proposalSvgIcons.length];
        const imageSrc = ind?.symbol && ind.symbol.trim() !== "" && ind.symbol !== "·"
            ? ind.symbol.startsWith("http://") || ind.symbol.startsWith("https://") || ind.symbol.startsWith("/")
                ? ind.symbol
                : `/storage/images/indicator/${ind.symbol}`
            : fallback.src;

        return (
            <img
                src={imageSrc}
                alt={ind.name || fallback.alt}
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain select-none pointer-events-none"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = fallback.src;
                }}
            />
        );
    };

    // Component for individual indicator card
    const IndicatorCard = ({ ind, index }) => (
        <div className="w-full max-w-[320px] lg:max-w-none mx-auto bg-white rounded-[26px] sm:rounded-[30px] p-7 sm:p-8 xl:p-9 border border-[#e8f1f5] shadow-[0_4px_20px_rgba(0,0,0,0.03)] shadow-[0_8px_25px_rgba(12,35,49,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center justify-between group min-h-[250px] select-none">
            {/* Circular Icon Badge */}
            <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-[#eaf4fb] border border-[#d6ecf7] flex items-center justify-center mb-6 sm:mb-7 transition-transform duration-300 group-hover:scale-105 shrink-0 shadow-none">
                {renderIcon(ind, index)}
            </div>

            {/* Metrics Number & Description */}
            <div className="flex flex-col items-center flex-1 justify-center w-full">
                {/* Optional Subtitle / Badge */}
                {(ind.subtitle || ind.badge) && (
                    <span className="inline-block px-3 py-1 bg-[#eaf4fb] text-[#60a9be] text-[11px] font-semibold uppercase tracking-wider rounded-full mb-2 border border-[#d6ecf7]">
                        {ind.subtitle || ind.badge}
                    </span>
                )}

                <h3 className="font-title font-brinnan text-3xl sm:text-4xl lg:text-[2.25rem] xl:text-[2.45rem] font-bold text-[#0c2331] tracking-tight mb-2 sm:mb-2.5 leading-tight">
                    {ind.name}
                </h3>

                {ind.description && (
                    <p className="text-[15px] sm:text-[16px] font-normal text-[#486581] leading-relaxed max-w-[240px] mx-auto">
                        {ind.description}
                    </p>
                )}
            </div>
        </div>
    );

    return (
        <section
            id={data?.element_id || "indicadores"}
            className={`bg-transparent pb-12 sm:pb-14 lg:pb-16 xl:pb-20 px-[5%] w-full relative ${
                data?.class || ""
            }`}
        >
            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* Optional Section Header */}
                {(data?.title || data?.subtitle) && (
                    <div className="text-center mb-10 max-w-2xl mx-auto">
                        {data?.subtitle && (
                            <span className="text-[#60a9be] text-xs sm:text-sm font-bold uppercase tracking-widest mb-1.5 block font-title">
                                {data.subtitle}
                            </span>
                        )}
                        {data?.title && (
                            <h2 className="font-title text-3xl sm:text-4xl font-bold text-[#0c2331] tracking-tight">
                                {data.title}
                            </h2>
                        )}
                    </div>
                )}

                {/* Indicators Container: Grid for <= 4 items, Swiper for > 4 items */}
                {indicatorsList.length <= 4 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 xl:gap-8">
                        {indicatorsList.map((ind, idx) => (
                            <IndicatorCard key={ind.id || idx} ind={ind} index={idx} />
                        ))}
                    </div>
                ) : (
                    <Swiper
                        modules={[Autoplay]}
                        slidesPerView={1}
                        loop={true}
                        autoplay={{
                            delay: 4500,
                            disableOnInteraction: false,
                        }}
                        className="w-full pb-4"
                    >
                        {Array.from(
                            { length: Math.ceil(indicatorsList.length / 4) },
                            (_, i) => indicatorsList.slice(i * 4, i * 4 + 4)
                        ).map((chunk, slideIdx) => (
                            <SwiperSlide key={slideIdx} className="h-auto">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 xl:gap-8 w-full">
                                    {chunk.map((ind, idx) => {
                                        const globalIdx = slideIdx * 4 + idx;
                                        return (
                                            <IndicatorCard
                                                key={ind.id || globalIdx}
                                                ind={ind}
                                                index={globalIdx}
                                            />
                                        );
                                    })}
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </section>
    );
};

export default IndicatorNgs;
