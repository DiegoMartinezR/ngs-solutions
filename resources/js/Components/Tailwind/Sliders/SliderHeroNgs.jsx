import React, { useMemo } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

/**
 * Helper to parse boolean values from various formats
 */
const parseBool = (value, defaultValue = true) => {
    if (
        value === true ||
        value === "true" ||
        value === "si" ||
        value === "yes" ||
        value === 1 ||
        value === "1"
    )
        return true;
    if (
        value === false ||
        value === "false" ||
        value === "no" ||
        value === 0 ||
        value === "0"
    )
        return false;
    return defaultValue;
};

/**
 * Curated high-fidelity retail security images for EAS solutions
 * Used as fallback when database has fewer than 4 items, ensuring
 * the vertical carousel always matches the reference design.
 */
const FALLBACK_SECURITY_CARDS = [
    {
        id: "fb-1",
        image: "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=800&q=80",
        alt: "Sensor RFID de techo para control de inventario",
        button_link: "/catalogo",
        heightClass: "h-64 sm:h-72 lg:h-80",
    },
    {
        id: "fb-2",
        image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
        alt: "Cámara inteligente de seguridad con IA en tienda",
        button_link: "/catalogo",
        heightClass: "h-72 sm:h-80 lg:h-96",
    },
    {
        id: "fb-3",
        image: "https://images.unsplash.com/photo-1580913428023-02c695666d61?auto=format&fit=crop&w=800&q=80",
        alt: "Escaneo de inventario retail con dispositivo móvil",
        button_link: "/catalogo",
        heightClass: "h-64 sm:h-72 lg:h-84",
    },
    {
        id: "fb-4",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
        alt: "Piochas y etiquetas de seguridad para cosméticos y retail",
        button_link: "/catalogo",
        heightClass: "h-72 sm:h-80 lg:h-96",
    },
    {
        id: "fb-5",
        image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80",
        alt: "Supermercado retail con antenas antihurto EAS",
        button_link: "/catalogo",
        heightClass: "h-64 sm:h-72 lg:h-80",
    },
    {
        id: "fb-6",
        image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=800&q=80",
        alt: "Control y monitoreo de pasillos en retail",
        button_link: "/catalogo",
        heightClass: "h-72 sm:h-80 lg:h-92",
    },
];

const SliderHeroNgs = ({ items = [], data = {}, generals = [] }) => {
    // Configuration from data
    const autoScroll =
        data?.autoScroll !== undefined ? parseBool(data.autoScroll, true) : true;
    const pauseOnHover =
        data?.pauseOnHover !== undefined
            ? parseBool(data.pauseOnHover, true)
            : true;
    const speedSeconds = parseInt(data?.speed, 10) || 32;

    // 1. Identify SEO Slider (is_seo === true/1) or fallback to first item
    const seoSlide = useMemo(() => {
        if (!Array.isArray(items) || items.length === 0) return null;
        const found = items.find(
            (slide) =>
                slide.is_seo === true ||
                slide.is_seo === 1 ||
                slide.is_seo === "1" ||
                slide.is_seo === "true"
        );
        return found || items[0];
    }, [items]);

    // 2. Collect image cards from the OTHER sliders for the vertical carousel
    const carouselItems = useMemo(() => {
        if (!Array.isArray(items) || items.length === 0) {
            return FALLBACK_SECURITY_CARDS;
        }

        // Filter other sliders (excluding the active SEO hero content slide)
        const otherSlides = items.filter(
            (slide) =>
                slide.id !== seoSlide?.id &&
                (slide.bg_image || slide.image || slide.bg_image_mobile)
        );

        // Map sliders to normalized card items
        const rawCards = (otherSlides.length > 0 ? otherSlides : items)
            .filter((slide) => slide.bg_image || slide.image || slide.bg_image_mobile)
            .map((slide, index) => {
                const imageFile =
                    slide.bg_image || slide.image || slide.bg_image_mobile;
                const imageUrl =
                    imageFile.startsWith("http") || imageFile.startsWith("/")
                        ? imageFile
                        : `/storage/images/slider/${imageFile}`;

                return {
                    id: slide.id || `slide-${index}`,
                    image: imageUrl,
                    alt: slide.name || "Solución Antihurto EAS NGS",
                    button_link: slide.button_link || "/catalogo",
                    button_new_tab: slide.button_new_tab || false,
                    // Alternate heights for realistic retail masonry look
                    heightClass:
                        index % 3 === 0
                            ? "h-64 sm:h-72 lg:h-80"
                            : index % 3 === 1
                            ? "h-72 sm:h-80 lg:h-96"
                            : "h-60 sm:h-68 lg:h-76",
                };
            });

        // Combine with fallback if cards count is small, ensuring dense, seamless scrolling
        let combined = [...rawCards];
        if (combined.length < 4) {
            combined = [...combined, ...FALLBACK_SECURITY_CARDS];
        }

        return combined;
    }, [items, seoSlide]);

    // Split items into 2 columns for vertical staggered motion
    const { column1, column2 } = useMemo(() => {
        const col1 = [];
        const col2 = [];
        carouselItems.forEach((item, idx) => {
            if (idx % 2 === 0) col1.push(item);
            else col2.push(item);
        });

        // Guarantee at least 4 items per column so infinite loop never gaps
        const fillColumn = (col) => {
            let filled = [...col];
            while (filled.length < 4) {
                filled = [...filled, ...col];
            }
            return filled;
        };

        return {
            column1: fillColumn(col1),
            column2: fillColumn(col2),
        };
    }, [carouselItems]);

    // Helper to format title with highlighted text (*text*) matching SliderNgs style
    const renderTitle = (text) => {
        if (!text) {
            return (
                <>
                    Soluciones <br />
                    Antihurto EAS
                </>
            );
        }

        // Support manual line breaks with "|" or "\n"
        const lines = text.split(/[|\n]/);

        return lines.map((line, lineIndex) => {
            const parts = line.split(/(\*[^*]+\*)/g);
            return (
                <React.Fragment key={lineIndex}>
                    {parts.map((part, partIndex) => {
                        if (part.startsWith("*") && part.endsWith("*")) {
                            return (
                                <span
                                    key={partIndex}
                                    className="relative inline-block text-[#60a9be] font-bold font-title"
                                >
                                    {part.slice(1, -1)}
                                </span>
                            );
                        }
                        return (
                            <React.Fragment key={partIndex}>
                                {part}
                            </React.Fragment>
                        );
                    })}
                    {lineIndex < lines.length - 1 && <br />}
                </React.Fragment>
            );
        });
    };

    // Active SEO data (with graceful high-fidelity defaults)
    const subtitle =
        seoSlide?.subtitle || "Sistemas de seguridad";
    const titleText =
        seoSlide?.name || "Soluciones Antihurto EAS";
    const description =
        seoSlide?.description ||
        "Soluciones integrales de antenas RFID, piochas de seguridad modernas y sensores de IA para un control de inventario y seguridad superiores en tiendas de retail. Descubra cómo NGS Solutions transforma su eficiencia operativa.";

    const primaryButtonText =
        seoSlide?.button_text || "Solicitar Demostración";
    const primaryButtonLink =
        seoSlide?.button_link || "/contacto";
    const primaryButtonNewTab = Boolean(seoSlide?.button_new_tab);

    const secondaryButtonText =
        seoSlide?.secondary_button_text || "Explorar Soluciones";
    const secondaryButtonLink =
        seoSlide?.secondary_button_link || "/catalogo";
    const secondaryButtonNewTab = Boolean(seoSlide?.secondary_button_new_tab);

    // Background watermark image from active SEO slider with fallback
    const fallbackImageItem = items?.find(
        (slide) =>
            slide.id !== seoSlide?.id &&
            (slide.bg_image || slide.image || slide.bg_image_mobile)
    );
    const fallbackImageFile =
        fallbackImageItem?.bg_image ||
        fallbackImageItem?.image ||
        fallbackImageItem?.bg_image_mobile ||
        "02563dd1-b0d6-4135-a3da-01f551cd600f.webp";

    const fallbackImageUrl =
        fallbackImageFile.startsWith("http") || fallbackImageFile.startsWith("/")
            ? fallbackImageFile
            : `/storage/images/slider/${fallbackImageFile}`;

    const seoBgImage =
        seoSlide?.bg_image || seoSlide?.image || seoSlide?.bg_image_mobile;
    const seoBgImageUrl = seoBgImage
        ? seoBgImage.startsWith("http") || seoBgImage.startsWith("/")
            ? seoBgImage
            : `/storage/images/slider/${seoBgImage}`
        : fallbackImageUrl;

    return (
        <section
            id={data?.element_id || null}
            className={`relative w-full bg-[#F4F9FA] overflow-hidden min-h-[85vh] lg:min-h-[88vh] flex items-center ${
                data?.class || ""
            }`}
        >
            {/* CSS Animation Keyframes for Smooth Infinite Vertical Marquee */}
            <style>{`
                @keyframes ngsVerticalUp {
                    0% {
                        transform: translate3d(0, 0, 0);
                    }
                    100% {
                        transform: translate3d(0, -50%, 0);
                    }
                }
                @keyframes ngsVerticalDown {
                    0% {
                        transform: translate3d(0, -50%, 0);
                    }
                    100% {
                        transform: translate3d(0, 0, 0);
                    }
                }
                .animate-ngs-up {
                    animation: ngsVerticalUp ${speedSeconds}s linear infinite;
                    will-change: transform;
                }
                .animate-ngs-down {
                    animation: ngsVerticalDown ${Math.round(speedSeconds * 1.1)}s linear infinite;
                    will-change: transform;
                }
                .ngs-carousel-container:hover .animate-ngs-up,
                .ngs-carousel-container:hover .animate-ngs-down {
                    ${pauseOnHover ? "animation-play-state: paused;" : ""}
                }
            `}</style>

            {/* Watermark Texture from SEO Slider Background Image (anchored to left and center, noticeable) */}
            <div
                className="absolute inset-y-0 left-0 w-full sm:w-[90%] lg:w-[60%] xl:w-[54%] pointer-events-none select-none overflow-hidden z-0"
                style={{
                    maskImage:
                        "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 50%, rgba(0,0,0,0.3) 85%, rgba(0,0,0,0) 100%)",
                    WebkitMaskImage:
                        "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 50%, rgba(0,0,0,0.3) 85%, rgba(0,0,0,0) 100%)",
                }}
            >
                {/* Soft tint container matching #60a9be */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#60a9be]/5 via-[#60a9be]/2 to-transparent z-10" />

                    <img
                        src={seoBgImageUrl || fallbackImageUrl}
                        alt=""
                        className="w-full h-full object-cover object-left"
                        loading="eager"
                        onError={(e) => {
                            if (fallbackImageUrl && e.target.src !== fallbackImageUrl) {
                                e.target.src = fallbackImageUrl;
                            }
                        }}
                    />
                </div>

            {/* Main Content Container */}
            <div className="relative z-10 w-full mx-auto px-[5%] pt-8 lg:py-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
                    
                    {/* LEFT COLUMN: Hero Copy & Calls to Action */}
                    <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center items-start text-left max-w-xl  md:max-w-2xl 4xl:max-w-3xl">
                        
                        {/* Subtitle */}
                        {subtitle && (
                            <span className="text-[#2e515b] font-semibold text-lg sm:text-xl xl:text-2xl 4xl:text-3xl tracking-tight mb-3 sm:mb-4 font-title inline-block">
                                {subtitle}
                            </span>
                        )}

                        {/* Title (H1 / Heading) */}
                        <h1 className="text-[38px] sm:text-5xl md:text-6xl 3xl:text-7xl 4xl:text-[80px] font-title font-extrabold text-[#2e515b] leading-[1.08] tracking-tight mb-5 sm:mb-6">
                            {renderTitle(titleText)}
                        </h1>

                        {/* Description */}
                        {description && (
                            <p className="text-[#2e515b]/80 text-base sm:text-lg 3xl:text-xl 4xl:text-2xl leading-relaxed font-normal mb-8 sm:mb-10 max-w-xl 4xl:max-w-2xl">
                                {description}
                            </p>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-4 sm:gap-5 w-full sm:w-auto">
                            {/* Primary Button */}
                            {primaryButtonText && (
                                <a
                                    href={primaryButtonLink}
                                    target={primaryButtonNewTab ? "_blank" : "_self"}
                                    rel={primaryButtonNewTab ? "noopener noreferrer" : undefined}
                                    className="group inline-flex items-center justify-center gap-3 bg-[#60a9be] hover:bg-[#2e515b] text-white px-7 sm:px-8 py-3 4xl:py-4 rounded-full text-lg sm:text-lg 4xl:text-xl font-semibold hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto text-center !leading-normal"
                                >
                                    <span>{primaryButtonText}</span>
                                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                                </a>
                            )}

                            {/* Secondary Button */}
                            {secondaryButtonText && (
                                <a
                                    href={secondaryButtonLink}
                                    target={secondaryButtonNewTab ? "_blank" : "_self"}
                                    rel={secondaryButtonNewTab ? "noopener noreferrer" : undefined}
                                    className="inline-flex items-center justify-center bg-transparent hover:bg-[#2e515b] text-[#2e515b] hover:text-white border-2 border-[#2e515b] px-7 sm:px-8 py-3 4xl:py-4 rounded-full text-lg sm:text-lg 4xl:text-xl font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto text-center !leading-normal"
                                >
                                    {secondaryButtonText}
                                </a>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Vertical Staggered Multi-Column Carousel */}
                    <div className="lg:col-span-6 xl:col-span-6 w-full">
                        <div className="ngs-carousel-container relative w-full h-[520px] sm:h-[580px] lg:h-[660px] xl:h-[720px] 3xl:h-[900px] overflow-hidden select-none">
                            
                            {/* Two-Column Grid */}
                            <div className="grid grid-cols-2 gap-4 sm:gap-5 h-full px-1">
                                
                                {/* COLUMN 1 (Glides Upward) */}
                                <div className="h-full overflow-hidden">
                                    <div className={`${autoScroll ? "animate-ngs-up" : ""} flex flex-col gap-4 sm:gap-5`}>
                                        {/* Duplicate array for seamless infinite vertical scroll */}
                                        {[...column1, ...column1].map((card, idx) => (
                                            <a
                                                key={`col1-${card.id}-${idx}`}
                                                href={card.button_link || "#"}
                                                target={card.button_new_tab ? "_blank" : "_self"}
                                                rel={card.button_new_tab ? "noopener noreferrer" : undefined}
                                                className={`group relative block w-full ${card.heightClass} rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-slate-200 shrink-0 border border-black/5`}
                                            >
                                                <img
                                                    src={card.image}
                                                    alt={card.alt}
                                                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                    loading={idx < 2 ? "eager" : "lazy"}
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src =
                                                            "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=800&q=80";
                                                    }}
                                                />
                                                {/* Hover Overlay with Subtle Indicator */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#2e515b]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                                    <span className="text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 backdrop-blur-sm bg-white/20 px-3 py-1 rounded-full border border-white/20">
                                                        <span>Ver detalle</span>
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </span>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                {/* COLUMN 2 (Glides Downward / Staggered) */}
                                <div className="h-full overflow-hidden pt-6 sm:pt-10">
                                    <div className={`${autoScroll ? "animate-ngs-down" : ""} flex flex-col gap-4 sm:gap-5`}>
                                        {/* Duplicate array for seamless infinite vertical scroll */}
                                        {[...column2, ...column2].map((card, idx) => (
                                            <a
                                                key={`col2-${card.id}-${idx}`}
                                                href={card.button_link || "#"}
                                                target={card.button_new_tab ? "_blank" : "_self"}
                                                rel={card.button_new_tab ? "noopener noreferrer" : undefined}
                                                className={`group relative block w-full ${card.heightClass} rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-slate-200 shrink-0 border border-black/5`}
                                            >
                                                <img
                                                    src={card.image}
                                                    alt={card.alt}
                                                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                    loading={idx < 2 ? "eager" : "lazy"}
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src =
                                                            "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80";
                                                    }}
                                                />
                                                {/* Hover Overlay with Subtle Indicator */}
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#2e515b]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                                                    <span className="text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 backdrop-blur-sm bg-white/20 px-3 py-1 rounded-full border border-white/20">
                                                        <span>Ver detalle</span>
                                                        <ExternalLink className="w-3.5 h-3.5" />
                                                    </span>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default SliderHeroNgs;
