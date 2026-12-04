import React from "react";
import { ArrowRight, Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Loading } from "../Components/Resources/Loading";
import { NoResults } from "../Components/Resources/NoResult";
import SelectForm from "../Filters/Components/SelectForm";

const BlogMicjc = ({
    data = {},
    postsLatest = [],
    filterProps = {},
}) => {
    // Extraer propiedades pasadas desde Blog.jsx
    const {
        categories = [],
        activeCategory = "all",
        setActiveCategory = () => { },
        sortOption = "newest",
        setSortOption = () => { },
        currentPage = 1,
        setCurrentPage = () => { },
        filteredPosts = [],
        listLoading = false,
        totalPosts = 0,
        gridPostsPerPage = 6,
    } = filterProps;

    const sortOptions = [
        { value: "newest", label: "Más Recientes" },
        { value: "oldest", label: "Más Antiguos" },
        { value: "title-asc", label: "Título A-Z" },
        { value: "title-desc", label: "Título Z-A" },
    ];

    // Helper para formatear títulos con saltos de línea con '/' y *highlight* en celeste #60a9be
    const renderTitle = (text) => {
        if (!text) return null;
        const lines = String(text).split("/");
        return lines.map((line, lineIndex) => {
            const parts = line.trim().split(/(\*[^*]+\*)/g);
            return (
                <React.Fragment key={lineIndex}>
                    {lineIndex > 0 && <br />}
                    {parts.map((part, partIndex) => {
                        if (part.startsWith("*") && part.endsWith("*")) {
                            return (
                                <span key={partIndex} className="font-bold text-[#60a9be] font-title">
                                    {part.slice(1, -1)}
                                </span>
                            );
                        }
                        return <React.Fragment key={partIndex}>{part}</React.Fragment>;
                    })}
                </React.Fragment>
            );
        });
    };

    // Formateo de fechas (mismo formato que BlogSectionMicjc)
    const formatDate = (dateString) => {
        if (!dateString) return "";
        try {
            const date = new Date(
                dateString.includes("T") ? dateString : `${dateString}T00:00:00`
            );
            return isNaN(date.getTime())
                ? dateString
                : date.toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                });
        } catch (e) {
            return dateString;
        }
    };

    // Extracción de texto plano limpio de etiquetas HTML
    const extractText = (html, maxLength = 130) => {
        if (!html) return "";
        const text = String(html).replace(/<[^>]+>/g, "").trim();
        return text.length > maxLength
            ? text.substring(0, maxLength) + "..."
            : text;
    };

    // Tiempo estimado de lectura
    const calculateReadTime = (content) => {
        if (!content) return "3 min";
        const wordsPerMinute = 200;
        const text = String(content).replace(/<[^>]+>/g, "").trim();
        const wordCount = text.split(/\s+/).filter(Boolean).length;
        if (wordCount === 0) return "3 min";
        const readTime = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
        return `${readTime} min`;
    };

    // Resolver URL de imagen del post
    const getPostImageUrl = (post) => {
        if (!post?.image) return "/assets/img/noimage/no_img.jpg";
        if (
            post.image.startsWith("http") ||
            post.image.startsWith("/") ||
            post.image.startsWith("data:")
        ) {
            return post.image;
        }
        return `/storage/images/post/${post.image}`;
    };

    // Tomamos los 3 posts más recientes: 1 principal a la izquierda y 2 secundarios a la derecha (idéntico a BlogSectionMicjc)
    const latestThree = Array.isArray(postsLatest) ? postsLatest.slice(0, 3) : [];
    const featuredPost = latestThree[0] || null;
    const secondaryPosts = latestThree.slice(1, 3);

    const gridPosts = filteredPosts;

    // Paginación
    const totalPages = Math.ceil(totalPosts / gridPostsPerPage);

    // Variantes de animación (idénticas a BlogSectionMicjc)
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut",
            },
        },
    };

    return (
        <section
            id={data?.element_id || null}
            className={`py-12 md:py-16 px-[5%] relative w-full overflow-hidden bg-white min-h-screen ${data?.class_section || data?.class || ""}`}
        >
            <div className="w-full mx-auto max-w-[1400px]">
                {/* ── Cabecera opcional de la página Blog ── */}
                {(data?.title || data?.subtitle || data?.description) && (
                    <div className="max-w-3xl mb-6">
                        {data?.subtitle && (
                            <span className="inline-flex items-center gap-2 px-1 py-1 text-[#2e515b] font-semibold font-title text-lg uppercase tracking-wider rounded-full mb-3">
                                {data.subtitle}
                            </span>
                        )}
                        {data?.title && (
                            <h1 className={`font-title text-4xl md:text-5xl lg:text-6xl font-bold text-[#2e515b] tracking-tight leading-tight capitalize ${data?.class_title || ""}`}>
                                {renderTitle(data.title)}
                            </h1>
                        )}
                        {data?.description && (
                            <p className={`text-[#2e515b] text-base sm:text-lg font-light leading-relaxed mt-2.5 ${data?.class_description || ""}`}>
                                {data.description}
                            </p>
                        )}
                    </div>
                )}

                {/* ── HERO EDITORIAL (Mismo diseño y estilo de cards que BlogSectionMicjc) ── */}
                {featuredPost && (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-stretch"
                    >
                        {/* LEFT COLUMN: Post principal destacado (relación 3/5) */}
                        <motion.div
                            variants={itemVariants}
                            className={`w-full ${secondaryPosts.length > 0 ? "lg:col-span-3" : "lg:col-span-5"} h-auto min-h-[580px] sm:min-h-[640px] lg:h-[740px]`}
                        >
                            <article className="h-full">
                                <a
                                    href={`/post/${featuredPost.slug || ""}`}
                                    className={`group flex flex-col justify-between overflow-hidden transition-all duration-300 h-full p-4 sm:p-5 rounded-[22px] sm:rounded-[26px] bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 w-full ${data?.class_card || ""}`}
                                >
                                    {/* Imagen con padding y esquinas redondeadas */}
                                    <div className="relative w-full h-[300px] sm:h-[360px] lg:h-[410px] overflow-hidden rounded-[16px] sm:rounded-[20px] bg-neutral-100 shrink-0">
                                        <img
                                            src={getPostImageUrl(featuredPost)}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            alt={featuredPost?.title || featuredPost?.name || "Post destacado"}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = "/assets/img/noimage/no_img.jpg";
                                            }}
                                        />
                                    </div>

                                    {/* Contenido inferior */}
                                    <div className="pt-4 sm:pt-5 flex flex-col justify-between flex-grow">
                                        <div>
                                            {/* Categoría */}
                                            <span className="block text-base font-bold font-title tracking-normal text-[#2e515b] mb-1.5">
                                                {featuredPost?.category?.name || "Noticias"}
                                            </span>

                                            {/* Título */}
                                            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-title text-[#2e515b] group-hover:text-[#60a9be] transition-colors duration-300 leading-snug line-clamp-2 mb-2">
                                                {featuredPost.title || featuredPost.name}
                                            </h2>

                                            {/* Resumen */}
                                            <p className="text-base sm:text-lg text-[#2e515b] font-light leading-relaxed line-clamp-3 mb-4">
                                                {extractText(featuredPost.extract || featuredPost.summary || featuredPost.description || "", 170)}
                                            </p>
                                        </div>

                                        {/* Footer: Fecha + tiempo y botón circular con flecha */}
                                        <div className="flex items-center justify-between pt-3 mt-auto text-sm sm:text-base text-gray-400 font-medium">
                                            <div className="flex items-center gap-4 sm:gap-6">
                                                <span className="flex items-center gap-1.5">
                                                    <Calendar className="w-3.5 h-3.5 text-[#60a9be]" />
                                                    {formatDate(featuredPost?.created_at || featuredPost?.post_date)}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5 text-[#60a9be]" />
                                                    {calculateReadTime(featuredPost?.description || featuredPost?.content)}
                                                </span>
                                            </div>
                                            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#60a9be] group-hover:bg-[#2e515b] text-white flex items-center justify-center transition-colors duration-300 shadow-sm shrink-0">
                                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            </article>
                        </motion.div>

                        {/* RIGHT COLUMN: 2 cards apiladas con altura total fija en desktop (relación 2/5) */}
                        {secondaryPosts.length > 0 && (
                            <div className="flex flex-col gap-6 w-full lg:col-span-2 h-auto lg:h-[740px] justify-between">
                                {secondaryPosts.map((post, index) => (
                                    <motion.div
                                        key={post.id || `secondary-${index}`}
                                        variants={itemVariants}
                                        className="w-full h-auto min-h-[320px] sm:min-h-[345px] lg:h-[calc(50%-12px)]"
                                    >
                                        <article className="h-full">
                                            <a
                                                href={`/post/${post.slug || ""}`}
                                                className={`group flex flex-col justify-between overflow-hidden transition-all duration-300 h-full p-4 sm:p-5 rounded-[22px] sm:rounded-[24px] bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 w-full ${data?.class_card || ""}`}
                                            >
                                                {/* Imagen */}
                                                <div className="relative w-full h-40 sm:h-44 lg:h-[185px] overflow-hidden rounded-[14px] sm:rounded-[18px] bg-neutral-100 shrink-0">
                                                    <img
                                                        src={getPostImageUrl(post)}
                                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                        alt={post?.title || post?.name || "Artículo"}
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            e.target.src = "/assets/img/noimage/no_img.jpg";
                                                        }}
                                                    />
                                                </div>

                                                {/* Contenido inferior: texto + botón circular con flecha */}
                                                <div className="pt-3.5 sm:pt-4 flex items-center justify-between gap-3.5 flex-grow">
                                                    <div className="flex flex-col justify-between h-full flex-grow min-w-0">
                                                        <div>
                                                            <span className="block text-base font-bold font-title tracking-normal text-[#2e515b] mb-1.5">
                                                                {post?.category?.name || "Noticias"}
                                                            </span>

                                                            <h3 className="text-base sm:text-lg lg:text-[19px] font-bold font-title text-[#2e515b] group-hover:text-[#60a9be] transition-colors duration-300 leading-snug line-clamp-2 mb-2">
                                                                {post.title || post.name}
                                                            </h3>
                                                        </div>

                                                        <div className="flex items-center gap-3 sm:gap-4 text-sm sm:text-base text-gray-400 font-medium mt-auto pt-2">
                                                            <span className="flex items-center gap-1.5 shrink-0">
                                                                <Calendar className="w-3.5 h-3.5 text-[#60a9be]" />
                                                                {formatDate(post?.created_at || post?.post_date)}
                                                            </span>
                                                            <span className="flex items-center gap-1.5 shrink-0">
                                                                <Clock className="w-3.5 h-3.5 text-[#60a9be]" />
                                                                {calculateReadTime(post?.description || post?.content)}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#60a9be] group-hover:bg-[#2e515b] text-white flex items-center justify-center transition-colors duration-300 shadow-sm shrink-0 self-end">
                                                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                                                    </div>
                                                </div>
                                            </a>
                                        </article>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}

                {/* ── FILTROS Y GRILLA DE PUBLICACIONES RESTANTES ── */}
                <div className="mt-16 sm:mt-20 pt-10 sm:pt-12 border-t border-gray-100">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
                        <div>
                            <h3 className="font-title text-3xl sm:text-4xl font-bold text-[#2e515b] tracking-tight leading-tight">
                                {renderTitle(data?.title_all || "Artículos *Recientes*")}
                            </h3>
                        </div>

                        {/* Filtros Group */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto">
                            {/* Filtro por Categorías */}
                            <div className="w-full sm:w-56">
                                <SelectForm
                                    options={[
                                        { value: "all", label: "Todas las categorías" },
                                        ...categories.map((c) => ({ value: c.id, label: c.name })),
                                    ]}
                                    value={activeCategory}
                                    placeholder="Categoría"
                                    onChange={(val) => {
                                        setActiveCategory(val);
                                        setCurrentPage(1);
                                    }}
                                    className="bg-white border border-gray-200 hover:border-[#60a9be] rounded-full font-medium text-sm text-[#2e515b] shadow-xs transition-colors"
                                    classNameDropdown="rounded-2xl shadow-lg border border-gray-100 bg-white"
                                />
                            </div>

                            {/* Ordenar por */}
                            <div className="w-full sm:w-52">
                                <SelectForm
                                    options={sortOptions}
                                    value={sortOption}
                                    placeholder="Ordenar por"
                                    onChange={(val) => {
                                        setSortOption(val);
                                        setCurrentPage(1);
                                    }}
                                    className="bg-white border border-gray-200 hover:border-[#60a9be] rounded-full font-medium text-sm text-[#2e515b] shadow-xs transition-colors"
                                    classNameDropdown="rounded-2xl shadow-lg border border-gray-100 bg-white"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Estado de Carga o Sin Resultados */}
                    {listLoading ? (
                        <div className="flex justify-center py-20">
                            <Loading />
                        </div>
                    ) : gridPosts.length === 0 ? (
                        <div className="py-20 text-center">
                            <NoResults message="No se encontraron publicaciones que coincidan con los filtros seleccionados." />
                        </div>
                    ) : (
                        /* Grilla de Artículos (mismo estilo de card que BlogSectionMicjc) */
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={containerVariants}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pt-2"
                        >
                            {gridPosts.map((post, index) => (
                                <motion.div
                                    key={post.id || `grid-${index}`}
                                    variants={itemVariants}
                                    className="h-full"
                                >
                                    <article className="h-full">
                                        <a
                                            href={`/post/${post.slug || ""}`}
                                            className={`group flex flex-col justify-between overflow-hidden transition-all duration-300 h-full p-4 sm:p-5 rounded-[22px] sm:rounded-[26px] bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 w-full ${data?.class_card || ""}`}
                                        >
                                            {/* Imagen con padding y esquinas redondeadas */}
                                            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[16px] sm:rounded-[20px] bg-neutral-100 shrink-0">
                                                <img
                                                    src={getPostImageUrl(post)}
                                                    alt={post.title || post.name || "Artículo"}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = "/assets/img/noimage/no_img.jpg";
                                                    }}
                                                />
                                            </div>

                                            {/* Contenido inferior */}
                                            <div className="pt-4 sm:pt-5 flex flex-col justify-between flex-grow">
                                                <div>
                                                    {/* Categoría */}
                                                    <span className="block text-base font-bold font-title tracking-normal text-[#2e515b] mb-1.5">
                                                        {post?.category?.name || "Noticias"}
                                                    </span>

                                                    {/* Título */}
                                                    <h4 className="text-lg sm:text-xl font-bold font-title text-[#2e515b] group-hover:text-[#60a9be] transition-colors duration-300 leading-snug line-clamp-2 mb-2">
                                                        {post.title || post.name}
                                                    </h4>

                                                    {/* Resumen */}
                                                    <p className="text-sm sm:text-base text-[#2e515b] font-light leading-relaxed line-clamp-2 mb-4">
                                                        {extractText(post.extract || post.summary || post.description || "", 130)}
                                                    </p>
                                                </div>

                                                {/* Footer: Fecha + tiempo de lectura + botón circular con flecha */}
                                                <div className="flex items-center justify-between pt-3 mt-auto text-sm text-gray-400 font-medium gap-3">
                                                    <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-wrap">
                                                        <span className="flex items-center gap-1.5 shrink-0">
                                                            <Calendar className="w-3.5 h-3.5 text-[#60a9be]" />
                                                            {formatDate(post?.created_at || post?.post_date)}
                                                        </span>
                                                        <span className="flex items-center gap-1.5 shrink-0">
                                                            <Clock className="w-3.5 h-3.5 text-[#60a9be]" />
                                                            {calculateReadTime(post?.description || post?.content)}
                                                        </span>
                                                    </div>
                                                    <div className="w-10 h-10 rounded-full bg-[#60a9be] group-hover:bg-[#2e515b] text-white flex items-center justify-center transition-colors duration-300 shadow-sm shrink-0">
                                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                    </article>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {/* Paginación */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-2 sm:gap-3 pt-12">
                            <button
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-gray-200 text-[#2e515b] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#60a9be] hover:text-[#60a9be] transition-colors"
                                aria-label="Página anterior"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            <div className="flex items-center gap-1.5 sm:gap-2">
                                {[...Array(totalPages)].map((_, index) => {
                                    const pageNumber = index + 1;
                                    if (
                                        pageNumber === 1 ||
                                        pageNumber === totalPages ||
                                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                                    ) {
                                        return (
                                            <button
                                                key={pageNumber}
                                                onClick={() => setCurrentPage(pageNumber)}
                                                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full text-sm font-title font-semibold transition-all ${currentPage === pageNumber
                                                    ? "bg-[#2e515b] text-white shadow-sm"
                                                    : "border border-gray-200 text-[#2e515b] hover:border-[#60a9be] hover:text-[#60a9be]"
                                                    }`}
                                            >
                                                {pageNumber}
                                            </button>
                                        );
                                    } else if (
                                        pageNumber === currentPage - 2 ||
                                        pageNumber === currentPage + 2
                                    ) {
                                        return (
                                            <span key={pageNumber} className="px-1 text-gray-400 text-sm">
                                                ...
                                            </span>
                                        );
                                    }
                                    return null;
                                })}
                            </div>

                            <button
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border border-gray-200 text-[#2e515b] disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#60a9be] hover:text-[#60a9be] transition-colors"
                                aria-label="Página siguiente"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default BlogMicjc;
