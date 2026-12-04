import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";

/**
 * CategoryGridNGS: High-fidelity category grid component for NGS Solutions
 * Designed to replicate the clean EAS Retail Security UI layout:
 * - Left column: Tall featured category (e.g. Antenas) with soft circular background halo.
 * - Right column: Two stacked horizontal categories (e.g. Sensores, Accesorios y Complementos).
 */

// Taglines mapped by slug / name fallback when category description is empty
const DEFAULT_TAGLINES = {
    antenas: "Máxima detección, mayor tranquilidad.",
    sensores: "Seguridad discreta para todo tipo de productos.",
    "accesorios-y-complementos": "Todo lo que necesitas para un sistema completo.",
    accesorios: "Todo lo que necesitas para un sistema completo.",
    complementos: "Todo lo que necesitas para un sistema completo.",
};

const getCategoryTagline = (cat) => {
    if (cat?.description && cat.description.trim().length > 0) {
        return cat.description;
    }
    const slugKey = (cat?.slug || "").toLowerCase().trim();
    const nameKey = (cat?.name || "").toLowerCase().trim();

    return (
        DEFAULT_TAGLINES[slugKey] ||
        DEFAULT_TAGLINES[nameKey] ||
        "Tecnología avanzada para la prevención de pérdidas."
    );
};

const getCategoryImageUrl = (cat) => {
    const rawImage = cat?.image || cat?.banner;
    if (!rawImage) return null;
    if (rawImage.startsWith("http://") || rawImage.startsWith("https://") || rawImage.startsWith("/")) {
        return rawImage;
    }
    return `/storage/images/category/${rawImage}`;
};

export default function CategoryGridNGS({ categories = [] }) {
    if (!categories || categories.length === 0) return null;

    // Sort categories by order_index if available
    const sortedCategories = [...categories].sort(
        (a, b) => (a.order_index || 0) - (b.order_index || 0)
    );

    // Split categories into chunks of 3 for the signature NGS asymmetric bento layout
    const chunkSize = 3;
    const chunks = [];
    for (let i = 0; i < sortedCategories.length; i += chunkSize) {
        chunks.push(sortedCategories.slice(i, i + chunkSize));
    }

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    // Component for Tall Left Card (e.g. Antenas)
    const TallCard = ({ category }) => {
        const tagline = getCategoryTagline(category);
        const imageUrl = getCategoryImageUrl(category);
        const link = `/catalogo?category=${category?.slug || ""}`;

        return (
            <motion.a
                href={link}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col justify-between w-full h-full min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] bg-[#edf5f8] rounded-[24px] sm:rounded-[30px] p-7 sm:p-10 lg:p-12 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ease-out select-none border border-transparent hover:border-[#60a9be]/30"
            >
                {/* Soft Circular Halo behind the antenna image */}
                <div className="absolute w-72 h-72 sm:w-88 sm:h-88 lg:w-[440px] lg:h-[440px] rounded-full bg-[#dcf0f6] opacity-80 pointer-events-none -right-8 sm:right-2 lg:right-6 top-1/2 -translate-y-1/2 transition-transform duration-700 ease-out group-hover:scale-105" />

                {/* Left Text Information */}
                <div className="relative z-10 max-w-[240px] sm:max-w-[270px] lg:max-w-[300px]">
                    <h3 className="font-title text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-bold text-[#2e515b] tracking-tight !leading-none group-hover:text-[#60a9be] transition-colors duration-300">
                        {category?.name || "Antenas"}
                    </h3>
                    <p className="mt-3 text-base lg:text-lg text-[#2e515b] font-normal leading-relaxed">
                        {tagline}
                    </p>
                </div>

                {/* Antenna / Tall Product Image */}
                <div className="relative z-10 w-full flex-1 flex items-center justify-center sm:justify-center mt-4 sm:mt-0">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={category?.name || "Antenas"}
                            className="max-h-[340px] sm:max-h-[420px] lg:max-h-[480px] w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-105 drop-shadow-sm"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/api/cover/thumbnail/null";
                            }}
                        />
                    ) : (
                        <div className="w-24 h-48 flex items-center justify-center text-slate-300">
                            <Tag className="w-16 h-16" />
                        </div>
                    )}
                </div>
            </motion.a>
        );
    };

    // Component for Horizontal Stacked Cards (e.g. Sensores, Accesorios)
    const HorizontalCard = ({ category }) => {
        const tagline = getCategoryTagline(category);
        const imageUrl = getCategoryImageUrl(category);
        const link = `/catalogo?category=${category?.slug || ""}`;

        return (
            <motion.a
                href={link}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col md:flex-row items-center justify-between w-full h-full min-h-[320px] sm:min-h-[360px] md:min-h-[290px] lg:min-h-[276px] bg-[#edf5f8] rounded-[24px] sm:rounded-[30px] p-6 sm:p-8 md:p-8 lg:p-6 xl:p-8 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ease-out select-none border border-transparent hover:border-[#60a9be]/30"
            >
                {/* Brand Texture Background */}
                <img
                    src="/assets/img/texture-ngs-inverted.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute pointer-events-none select-none object-contain object-right right-0 bottom-0 md:top-1/2 md:-translate-y-1/2 md:bottom-auto h-[80%] sm:h-[90%] md:h-[95%] lg:h-full w-auto opacity-75 sm:opacity-85 transition-transform duration-700 ease-out group-hover:scale-105 origin-right"
                />

                {/* Left/Top Text Information */}
                <div className="relative z-10 w-full pr-0 mb-6 md:w-1/2 md:max-w-none md:pr-6 md:mb-0 lg:w-auto lg:max-w-[240px] xl:max-w-[280px] lg:pr-2">
                    <h3 className="font-title text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#2e515b] !leading-none lg:!tracking-normal group-hover:text-[#60a9be] transition-colors duration-300">
                        {category?.name || "Categoría"}
                    </h3>
                    <p className="mt-3 sm:mt-4 lg:mt-2 text-base lg:text-lg text-[#2e515b] font-normal leading-relaxed line-clamp-2">
                        {tagline}
                    </p>
                </div>

                {/* Right/Bottom Product Image */}
                <div className="relative z-10 w-full md:w-1/2 h-full flex items-center justify-center md:justify-end">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={category?.name || "Categoría"}
                            className="max-h-[180px] sm:max-h-[220px] md:max-h-[250px] lg:max-h-[300px] max-w-full w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-105 drop-shadow-sm"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/api/cover/thumbnail/null";
                            }}
                        />
                    ) : (
                        <div className="w-20 h-20 flex items-center justify-center text-slate-300">
                            <Tag className="w-12 h-12" />
                        </div>
                    )}
                </div>
            </motion.a>
        );
    };

    // Component for Full-Width Half & Half Card (used when only 1 category in chunk: 1st, 4th, 7th, etc.)
    const WideHalfCard = ({ category }) => {
        const tagline = getCategoryTagline(category);
        const imageUrl = getCategoryImageUrl(category);
        const link = `/catalogo?category=${category?.slug || ""}`;

        return (
            <motion.a
                href={link}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col md:flex-row items-center justify-between w-full min-h-[360px] sm:min-h-[400px] lg:min-h-[450px] bg-[#edf5f8] rounded-[24px] sm:rounded-[30px] p-7 sm:p-10 lg:p-12 xl:p-14 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ease-out select-none border border-transparent hover:border-[#60a9be]/30"
            >
                {/* Soft Circular Halo behind image */}
                <div className="absolute w-72 h-72 sm:w-96 sm:h-96 lg:w-[480px] lg:h-[480px] rounded-full bg-[#dcf0f6] opacity-80 pointer-events-none -right-8 sm:right-6 lg:right-16 top-1/2 -translate-y-1/2 transition-transform duration-700 ease-out group-hover:scale-105" />

                {/* Left (Desktop 50%) / Top (Mobile) Text Information */}
                <div className="relative z-10 w-full md:w-1/2 flex flex-col justify-center items-start pr-0 md:pr-6 lg:pr-10 mb-6 md:mb-0">
                    <h3 className="font-title text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-bold text-[#2e515b] tracking-tight !leading-none group-hover:text-[#60a9be] transition-colors duration-300">
                        {category?.name || "Categoría"}
                    </h3>
                    <p className="mt-3 sm:mt-4 text-base lg:text-lg text-[#2e515b] font-normal leading-relaxed max-w-xl">
                        {tagline}
                    </p>
                </div>

                {/* Right (Desktop 50%) / Bottom (Mobile) Product Image */}
                <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center md:justify-end">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={category?.name || "Categoría"}
                            className="max-h-[220px] sm:max-h-[280px] md:max-h-[340px] lg:max-h-[380px] xl:max-h-[420px] max-w-full w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-105 drop-shadow-md"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/api/cover/thumbnail/null";
                            }}
                        />
                    ) : (
                        <div className="w-24 h-48 flex items-center justify-center text-slate-300">
                            <Tag className="w-16 h-16" />
                        </div>
                    )}
                </div>
            </motion.a>
        );
    };

    // Render a single chunk of categories
    const renderChunk = (chunk, chunkIndex) => {
        const count = chunk.length;
        const isAlternated = chunkIndex % 2 === 1;

        if (count === 3) {
            return (
                <div
                    key={`chunk-${chunkIndex}`}
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 xl:gap-8 ${
                        chunkIndex > 0 ? "mt-7 sm:mt-8" : ""
                    }`}
                >
                    {/* If alternated chunk, swap columns for dynamic magazine editorial layout */}
                    {!isAlternated ? (
                        <>
                            {/* Column 1: Tall Featured Card */}
                            <div className="w-full h-full">
                                <TallCard category={chunk[0]} />
                            </div>

                            {/* Column 2: 2 Stacked Horizontal Cards */}
                            <div className="flex flex-col gap-6 sm:gap-7 xl:gap-8 w-full h-full">
                                <div className="flex-1">
                                    <HorizontalCard category={chunk[1]} />
                                </div>
                                <div className="flex-1">
                                    <HorizontalCard category={chunk[2]} />
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Column 1: 2 Stacked Horizontal Cards */}
                            <div className="flex flex-col gap-6 sm:gap-7 xl:gap-8 w-full h-full order-2 lg:order-1">
                                <div className="flex-1">
                                    <HorizontalCard category={chunk[0]} />
                                </div>
                                <div className="flex-1">
                                    <HorizontalCard category={chunk[1]} />
                                </div>
                            </div>

                            {/* Column 2: Tall Featured Card */}
                            <div className="w-full h-full order-1 lg:order-2">
                                <TallCard category={chunk[2]} />
                            </div>
                        </>
                    )}
                </div>
            );
        }

        if (count === 2) {
            return (
                <div
                    key={`chunk-${chunkIndex}`}
                    className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 xl:gap-8 ${
                        chunkIndex > 0 ? "mt-7 sm:mt-8" : ""
                    }`}
                >
                    <div className="w-full h-full">
                        <HorizontalCard category={chunk[0]} />
                    </div>
                    <div className="w-full h-full">
                        <HorizontalCard category={chunk[1]} />
                    </div>
                </div>
            );
        }

        if (count === 1) {
            return (
                <div
                    key={`chunk-${chunkIndex}`}
                    className={`w-full ${chunkIndex > 0 ? "mt-7 sm:mt-8" : ""}`}
                >
                    <WideHalfCard category={chunk[0]} />
                </div>
            );
        }

        return null;
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="w-full"
        >
            {chunks.map((chunk, index) => renderChunk(chunk, index))}
        </motion.div>
    );
}
