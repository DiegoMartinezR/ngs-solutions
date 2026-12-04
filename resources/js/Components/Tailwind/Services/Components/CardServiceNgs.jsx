import React from "react";
import { ArrowRight } from "lucide-react";

/**
 * CardServiceNgs — Tarjeta individual de solución/servicio con recorte curvo (notch cutout),
 * overlay de gradiente azul pizarra oceánico y botón de acción flotante circular.
 */
const CardServiceNgs = ({
    service = {},
    onClick = () => {},
    notchFill = "#ffffff",
    className = "",
}) => {
    if (!service || Object.keys(service).length === 0) return null;

    const title = service.title || service.name || "Servicio Especializado";

    const getImageUrl = (srv) => {
        const rawImg = srv.image || srv.background_image || srv.banner || srv.img;
        if (!rawImg) return "/api/cover/thumbnail/null";
        if (
            rawImg.startsWith("http://") ||
            rawImg.startsWith("https://") ||
            rawImg.startsWith("/api/") ||
            rawImg.startsWith("/storage/")
        ) {
            return rawImg;
        }
        return `/api/services/media/${rawImg}`;
    };

    const handleImgError = (e) => {
        const currentSrc = e.target.src;
        if (service.image && !currentSrc.includes("/storage/images/service/")) {
            e.target.src = `/storage/images/service/${service.image}`;
        } else {
            e.target.src = "/api/cover/thumbnail/null";
        }
    };

    const serviceUrl =
        service.link ||
        service.url ||
        (service.slug ? `/servicio/${service.slug}` : (service.id ? `/servicio/${service.id}` : "#"));

    return (
        <a
            href={serviceUrl}
            className={`group block cursor-pointer h-full select-none text-left no-underline ${className}`}
            onClick={(e) => {
                if (onClick) onClick(service, e);
            }}
        >
            <div className="relative h-[360px] sm:h-[380px] lg:h-[420px] xl:h-[480px] rounded-[24px] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-500 group-hover:-translate-y-1 ">
                {/* Image */}
                <img
                    src={getImageUrl(service)}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={handleImgError}
                    loading="lazy"
                />

                {/* Soft Gradient Overlay con #2e515b */}
                <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-500"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(46, 81, 91, 0) 35%, rgba(46, 81, 91, 0.25) 55%, rgba(46, 81, 91, 0.6) 78%, rgba(46, 81, 91, 0.88) 98%)",
                    }}
                />

                {/* Content overlay - title at bottom left */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 pr-28 sm:pr-32 z-10 pointer-events-none">
                    <h3 className="font-title font-brinnan text-white text-lg sm:text-xl font-medium leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
                        {title}
                    </h3>
                </div>

                {/* Bottom-right smooth curved notch cutout */}
                <svg
                    className="absolute bottom-0 right-0 w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] pointer-events-none z-10"
                    viewBox="0 0 80 80"
                    fill={notchFill}
                >
                    <path d="M 0 80 A 18 18 0 0 0 18 62 A 44 44 0 0 1 62 18 A 18 18 0 0 0 80 0 L 80 80 Z" />
                </svg>

                {/* Circular action button */}
                <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 z-20 pointer-events-none">
                    <div className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] rounded-full bg-[#19354d] flex items-center justify-center text-white shadow-[0_2px_10px_rgba(25,53,77,0.25)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#12283a]">
                        <ArrowRight
                            size={20}
                            strokeWidth={2.2}
                            className="text-white transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                    </div>
                </div>
            </div>
        </a>
    );
};

export default CardServiceNgs;
