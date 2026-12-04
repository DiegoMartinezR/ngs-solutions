import React from "react";
import { ArrowRight } from "lucide-react";
import CategoryGridNGSComponent from "./Components/CategoryGridNGS";

/**
 * CategoryGridNGS: Section component for NGS Solutions Category Grid
 * Selectable in Admin System under "Categorías" -> "CategoryGridNGS"
 * Replicates the high-fidelity EAS Retail Security category layout with:
 * - Header: "Explora nuestras categorías" + Pill button "Ver todas las categorías ->"
 * - Left column: Tall Antenas card with soft circular halo
 * - Right column: Stacked Sensores + Accesorios y Complementos cards
 */
const CategoryGridNGS = ({ data = {}, items = [], categories = [] }) => {
    // Resolve category list from props
    const categoryList =
        (items && items.length > 0 ? items : null) ||
        (categories && categories.length > 0 ? categories : []) ||
        [];

    // If no dynamic categories are available, provide default structure matching the design
    const finalCategories =
        categoryList.length > 0
            ? categoryList
            : [
                  {
                      name: "Antenas",
                      slug: "antenas",
                      description: "Máxima detección, mayor tranquilidad.",
                      image: "d528b89c-c198-404f-9675-1533cf55a439.webp",
                  },
                  {
                      name: "Sensores",
                      slug: "sensores",
                      description: "Seguridad discreta para todo tipo de productos.",
                      image: "eae8179c-39a2-43b0-8222-2ee3ce51c351.webp",
                  },
                  {
                      name: "Accesorios y Complementos",
                      slug: "accesorios-y-complementos",
                      description: "Todo lo que necesitas para un sistema completo.",
                      image: "ccad577b-5b47-43cb-8c67-9cd7b7528cc4.webp",
                  },
              ];

    const titleText = data?.title || "Explora nuestras categorías";
    const subtitleText = data?.subtitle || null;
    const buttonText = data?.button_text || "Ver todas las categorías";
    const buttonLink = data?.button_link || data?.link_catalog || "/catalogo";

    return (
        <section
            id={data?.element_id || "categorias"}
            className={`bg-white relative w-full overflow-hidden ${
                data?.class || data?.class_container || ""
            }`}
        >
            <div className="max-w-[1600px] mx-auto px-[5%]">
                {/* Header Section: Title on left, Pill Button on right */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-12">
                    <div>
                        {subtitleText && (
                            <span className="text-[#60a9be] text-xs sm:text-sm font-bold uppercase tracking-widest mb-1 block font-title">
                                {subtitleText}
                            </span>
                        )}
                        <h2
                            className={`font-title text-4xl md:text-5xl 3xl:text-[53px] 4xl:text-6xl font-bold text-[#2e515b] tracking-normal leading-tight ${
                                data?.class_title || ""
                            }`}
                        >
                            {titleText}
                        </h2>
                    </div>

                    {buttonText && (
                        <a
                            href={buttonLink}
                            className="group/btn inline-flex items-center justify-center gap-2.5 py-3 px-6 sm:px-7 rounded-full border border-[#60a9be] text-[#60a9be] hover:bg-[#60a9be] hover:text-white transition-all duration-300 text-lg 3xl:text-lg 4xl:text-xl font-medium shadow-sm hover:shadow self-start sm:self-auto shrink-0 !leading-normal"
                        >
                            <span>{buttonText}</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </a>
                    )}
                </div>

                {/* Category Bento Grid */}
                <CategoryGridNGSComponent categories={finalCategories} />
            </div>
        </section>
    );
};

export default CategoryGridNGS;
