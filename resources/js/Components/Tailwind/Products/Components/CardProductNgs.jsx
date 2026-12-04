import React, { useState } from "react";

/**
 * CardProductNgs — Componente individual de tarjeta de producto NGS Solutions.
 * Implementa el diseño de corte biselado diagonal (EAS hardware chamfered cut)
 * con doble capa de profundidad, badge de categoría y tipografía corporativa.
 */
const CardProductNgs = ({ product = {}, data = {} }) => {
    const [hovered, setHovered] = useState(false);

    if (!product || Object.keys(product).length === 0) return null;

    const slug = product.slug || product.id;
    const imageUrl = product.image
        ? product.image.startsWith("http://") || product.image.startsWith("https://") || product.image.startsWith("/")
            ? product.image
            : `/storage/images/item/${product.image}`
        : "/api/cover/thumbnail/null";

    const categoryName =
        product.category?.name ||
        product.category_name ||
        (typeof product.category === "string" ? product.category : null) ||
        "Accesorios y complementos";

    // Clean html tags if present in description
    const rawDesc =
        product.summary ||
        product.short_description ||
        product.description ||
        "Equipo especializado de alta seguridad y protección contra pérdidas para retail.";
    const cleanDesc =
        typeof rawDesc === "string" ? rawDesc.replace(/<[^>]*>?/gm, "").trim() : rawDesc;

    const link = slug ? `/product/${slug}` : "#";

    return (
        <a
            href={link}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="w-full max-w-[340px] sm:max-w-none mx-auto block relative group h-full cursor-pointer select-none text-left"
        >
            {/* Card container: diagonal chamfers on top-left and bottom-right */}
            <div
                className="relative p-[1.5px] bg-[#dce8f0] group-hover:bg-[#b8d4e6] rounded-tr-[24px] rounded-bl-[24px] z-10 shadow-[0_4px_20px_rgba(25,53,77,0.04)] transition-all duration-300"
                style={{
                    clipPath:
                        "polygon(22px 0%, 100% 0%, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0% 100%, 0% 22px)",
                }}
            >
                {/* 3. Main White Card Inner */}
                <div
                    className="bg-white rounded-tr-[23px] rounded-bl-[23px] p-6 sm:p-7 flex flex-col justify-between h-[515px] sm:h-[540px]"
                    style={{
                        clipPath:
                            "polygon(21px 0%, 100% 0%, 100% calc(100% - 23px), calc(100% - 23px) 100%, 0% 100%, 0% 21px)",
                    }}
                >
                    {/* Top Category Badge */}
                    <div className="self-start">
                        <span className="inline-block px-4 py-1.5 rounded-full border border-[#cde0ea] bg-white text-[#19354d] text-xs font-medium tracking-wide">
                            {categoryName}
                        </span>
                    </div>

                    {/* Product Image Area */}
                    <div className="flex-1 flex items-center justify-center p-2 my-2 min-h-[210px] sm:min-h-[235px] overflow-hidden">
                        <img
                            src={imageUrl}
                            alt={product.name || "Equipo NGS"}
                            className="max-h-[205px] sm:max-h-[225px] w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 drop-shadow-sm"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "/api/cover/thumbnail/null";
                            }}
                        />
                    </div>

                    {/* Content: Title, Summary & Button */}
                    <div className="mt-auto pt-2">
                        <h3
                            className="font-title !capitalize text-[#2e515b] text-xl sm:text-[22px] font-bold leading-tight mb-2 !tracking-normal line-clamp-2 group-hover:text-[#60a9be] transition-colors duration-300"
                            title={product.name}
                        >
                            {product.name}
                        </h3>
                        <p className="text-[#5e7182] text-sm lg:text-base leading-relaxed line-clamp-2 h-[50px] font-normal">
                            {cleanDesc}
                        </p>

                        {/* Botón Ver Detalle */}
                        <div className="mt-4 pt-1">
                            <span className="w-full inline-flex items-center justify-center font-title gap-2 py-3 px-5 uppercase rounded-full bg-[#60a9be] group-hover:bg-[#4d97ac] text-white font-light text-xs sm:text-sm tracking-wider transition-all duration-300 shadow-sm group-hover:shadow-md active:scale-95">
                                Ver Detalles
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </a>
    );
};

export { CardProductNgs };
export default CardProductNgs;
