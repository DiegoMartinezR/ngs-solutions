import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import CardProductNgs from "./Components/CardProductNgs";

/**
 * ProductsNgs — Sección de productos destacados NGS Solutions.
 * Estilo de alta ingeniería EAS con tarjetas biseladas (chamfered cut),
 * botones flotantes de navegación en azul marino profundo y soporte para texto destacado.
 */
const ProductsNgs = ({ items = [], data = {} }) => {
    const [productSwiper, setProductSwiper] = useState(null);

    // Formatter for title text with *highlight* matching brand color (#60a9be)
    const renderTitle = (text) => {
        if (!text) {
            return (
                <>
                    Equipos{" "}
                    <span className="font-bold text-[#60a9be] font-title">
                        más solicitados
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

    // Fallback sample items matching EAS hardware catalog if no DB items available
    const fallbackItems = [
        {
            name: "Loop desactivador (RF)",
            slug: "loop-desactivador-rf",
            category: { name: "Accesorios y complementos" },
            summary:
                "El loop desactivador (RF) se integra de manera discreta en mostradores y puntos de cobro.",
            image: "loop-desactivador.png",
        },
        {
            name: "Bocina Alarma EAS",
            slug: "bocina-alarma-eas",
            category: { name: "Accesorios y complementos" },
            summary:
                "Componente esencial para asegurar la señalización acústica de alerta en accesos.",
            image: "bocina.png",
        },
        {
            name: "Mono transreceptor Plexiglass",
            slug: "mono-transreceptor-plexiglass",
            category: { name: "Antenas" },
            summary:
                "Pedestal NGS mono plexiglass black diseñado para máxima detección y estética premium.",
            image: "mono-transreceptor.png",
        },
        {
            name: "Antena Pegasus AM",
            slug: "antena-pegasus-am-premium",
            category: { name: "Antenas AM" },
            summary:
                "Arco antihurto acrílico premium con tecnología acustomagnética y alertas visuales.",
            image: "antena-pegasus-transparent.png",
        },
        {
            name: "Sensor Ovni Strong RF",
            slug: "sensor-ovni-strong-rf",
            category: { name: "Tags Rígidos" },
            summary:
                "Tag de radiofrecuencia ultra-resistente con diseño circular plano que impide forzado.",
            image: "sensor-ovni-transparent.png",
        },
        {
            name: "Imán Desacoplador 12000GS",
            slug: "desacoplador-magnetico-12000gs",
            category: { name: "Desacopladores" },
            summary:
                "Desacoplador magnético de gran potencia compatible con todos los tags estándar.",
            image: "desacoplador-iman-transparent.png",
        },
    ];

    const displayItems = items && items.length > 0 ? items : fallbackItems;

    const titleText = data?.title || "Equipos *más solicitados*";
    const buttonText = data?.button_text || "Ver todos los equipos";
    const buttonLink = data?.button_link || "/catalogo";

    return (
        <section
            id={data?.element_id || "productos"}
            className={`py-12 sm:py-16 md:py-20 px-[5%] relative w-full overflow-hidden bg-white ${
                data?.class || ""
            }`}
        >
            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* ── Section Header ── */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
                    <div className="max-w-3xl">
                        <h2 className="font-title text-4xl md:text-5xl 3xl:text-[53px] 4xl:text-6xl font-bold text-[#2e515b] tracking-tight leading-tight">
                            {renderTitle(titleText)}
                        </h2>
                        {data?.description && (
                            <p className="text-gray-500 text-base sm:text-lg font-light leading-relaxed mt-2.5">
                                {data.description}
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
                </div>

                {/* ── Carousel Wrapper with Floating Buttons ── */}
                <div className="relative w-full">
                    {/* Previous Button */}
                    <button
                        onClick={() => productSwiper?.slidePrev()}
                        className="flex absolute -left-2 sm:-left-3 md:-left-5 lg:-left-6 xl:-left-7 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#2e515b] text-white border border-white/20 items-center justify-center hover:bg-[#12283a] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer backdrop-blur-sm"
                        aria-label="Anterior equipo"
                    >
                        <ChevronLeft
                            size={18}
                            strokeWidth={2.5}
                            className="sm:w-[22px] sm:h-[22px] text-white group-hover:-translate-x-0.5 transition-transform duration-300"
                        />
                    </button>

                    {/* Next Button */}
                    <button
                        onClick={() => productSwiper?.slideNext()}
                        className="flex absolute -right-2 sm:-right-3 md:-right-5 lg:-right-6 xl:-right-7 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#2e515b] text-white border border-white/20 items-center justify-center  hover:bg-[#12283a] hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer backdrop-blur-sm"
                        aria-label="Siguiente equipo"
                    >
                        <ChevronRight
                            size={18}
                            strokeWidth={2.5}
                            className="sm:w-[22px] sm:h-[22px] text-white group-hover:translate-x-0.5 transition-transform duration-300"
                        />
                    </button>

                    {/* Swiper Carousel */}
                    <Swiper
                        modules={[Autoplay]}
                        onSwiper={setProductSwiper}
                        spaceBetween={20}
                        slidesPerView={1}
                        loop={displayItems.length > 4}
                        autoplay={{
                            delay: 5500,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2, spaceBetween: 24 },
                            1024: { slidesPerView: 3, spaceBetween: 28 },
                            1280: { slidesPerView: 3, spaceBetween: 10 },
                        }}
                        className="overflow-hidden py-4"
                    >
                        {displayItems.map((product, idx) => (
                            <SwiperSlide
                                key={product.id || idx}
                                className="h-auto pb-4 pr-2 pt-1 pl-1"
                            >
                                <CardProductNgs product={product} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export { CardProductNgs as ProductCardNgs, CardProductNgs };
export default ProductsNgs;
