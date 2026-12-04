import React from "react";
import { ArrowRight, ShieldCheck, Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";

const BlogSectionMicjc = ({ data = {}, items = [] }) => {
    if (!items || items.length === 0) return null;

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

    // Parámetros de Header con fallback robusto
    const sectionTitle = data?.title || data?.name || "Artículos & *Novedades*";
    const sectionSubtitle = data?.subtitle || data?.badge;
    const sectionDescription = data?.description || data?.summary;
    const buttonText = data?.button_text || data?.view_all_text || data?.btn_text || "Ver todos los artículos";
    const buttonLink = data?.button_link || data?.blog_url || "/blogs";

    // Tomamos los 3 posts más recientes: 1 principal a la izquierda y 2 secundarios a la derecha (2 filas en desktop)
    const latestPosts = items.slice(0, 3);
    const featuredPost = latestPosts[0];
    const secondaryPosts = latestPosts.slice(1, 3);

    // Formateo de fechas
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
        const text = html.replace(/<[^>]+>/g, "").trim();
        return text.length > maxLength
            ? text.substring(0, maxLength) + "..."
            : text;
    };

    // Tiempo estimado de lectura
    const calculateReadTime = (content) => {
        if (!content) return "3 min";
        const wordsPerMinute = 200;
        const text = content.replace(/<[^>]+>/g, "").trim();
        const wordCount = text.split(/\s+/).length;
        const readTime = Math.ceil(wordCount / wordsPerMinute);
        return `${readTime} min`;
    };

    // Variantes de animación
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
            id={data?.element_id || "noticias"}
            className={`pt-6 pb-16 md:pb-24 px-[5%] relative w-full overflow-hidden bg-white ${data?.class_section || data?.class || ""}`}
        >
            <div className="max-w-[1400px] mx-auto z-10 outline-none focus:outline-none">
                {/* ── Section Header (Estilo unificado con ServicesCards y ProductsNgs) ── */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
                    <div className="max-w-3xl">
                        {sectionSubtitle && (
                            <span className="inline-flex items-center gap-2 px-1 py-1  text-[#2e515b] font-semibold font-title text-lg uppercase tracking-wider rounded-full mb-3 ">
                                {sectionSubtitle}
                            </span>
                        )}
                        <h2 className={`font-title text-4xl md:text-5xl 3xl:text-[53px] 4xl:text-6xl font-bold text-[#2e515b] tracking-tight leading-tight ${data?.class_title || ""}`}>
                            {renderTitle(sectionTitle)}
                        </h2>
                        {sectionDescription && (
                            <p className={`text-[#2e515b] text-base sm:text-lg font-light leading-relaxed mt-2.5 ${data?.class_description || ""}`}>
                                {sectionDescription}
                            </p>
                        )}
                    </div>

                    {buttonText && (
                        <a
                            href={buttonLink}
                            className={`group inline-flex items-center justify-center gap-2 px-7 py-3 lg:py-4 rounded-full bg-[#d57748] hover:bg-[#bf6537] text-white transition-all duration-300 text-lg 3xl:text-lg 4xl:text-xl font-medium !tracking-normal !leading-none shrink-0 self-start sm:self-auto ${data?.class_button || ""}`}
                        >
                            <span>{buttonText}</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                    )}
                </div>

                {/* ── Editorial Grid (Columna izquierda destacada + 2 filas a la derecha en Desktop) ── */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={containerVariants}
                    className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-stretch"
                >
                    {/* LEFT COLUMN: Post principal con altura fija responsiva (relación 3/5) */}
                    {featuredPost && (
                        <motion.div variants={itemVariants} className="w-full lg:col-span-3 h-auto min-h-[580px] sm:min-h-[640px] lg:h-[740px]">
                            <article className="h-full">
                                <a
                                    href={`/post/${featuredPost.slug}`}
                                    className={`group flex flex-col justify-between overflow-hidden transition-all duration-300 h-full p-4 sm:p-5 rounded-[22px] sm:rounded-[26px] bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 w-full ${data?.class_card || ""}`}
                                >
                                    {/* Imagen con más altura y padding respecto al contenedor */}
                                    <div className="relative w-full h-[300px] sm:h-[360px] lg:h-[410px] overflow-hidden rounded-[16px] sm:rounded-[20px] bg-neutral-100 shrink-0">
                                        <img
                                            src={
                                                featuredPost?.image
                                                    ? `/storage/images/post/${featuredPost.image}`
                                                    : "/assets/img/noimage/no_img.jpg"
                                            }
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            alt={featuredPost?.title || featuredPost?.name}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = "/assets/img/noimage/no_img.jpg";
                                            }}
                                        />
                                    </div>

                                    {/* Contenido inferior */}
                                    <div className="pt-4 sm:pt-5 flex flex-col justify-between flex-grow">
                                        <div>
                                            {/* Categoría: texto uppercase #60a9be */}
                                            <span className="block text-base font-bold font-title tracking-normal text-[#2e515b] mb-1.5">
                                                {featuredPost?.category?.name || "Noticias"}
                                            </span>

                                            {/* Título */}
                                            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-title text-[#2e515b] group-hover:text-[#60a9be] transition-colors duration-300 leading-snug line-clamp-2 mb-2">
                                                {featuredPost.title || featuredPost.name}
                                            </h3>

                                            {/* Resumen */}
                                            <p className="text-base sm:text-lg text-[#2e515b] font-light leading-relaxed line-clamp-3 mb-4">
                                                {extractText(featuredPost.extract || featuredPost.description || "", 170)}
                                            </p>
                                        </div>

                                        {/* Footer: Fechas + tiempo y botón circular con flecha */}
                                        <div className="flex items-center justify-between pt-3 mt-auto text-sm sm:text-base text-gray-400 font-medium">
                                            <div className="flex items-center gap-4 sm:gap-6">
                                                <span className="flex items-center gap-1.5">
                                                    <Calendar className="w-3.5 h-3.5 text-[#60a9be]" />
                                                    {formatDate(featuredPost?.created_at || featuredPost?.post_date)}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <Clock className="w-3.5 h-3.5 text-[#60a9be]" />
                                                    {calculateReadTime(featuredPost?.description)}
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
                    )}

                    {/* RIGHT COLUMN: 2 cards stacked con altura total fija en desktop (relación 2/5) */}
                    <div className="flex flex-col gap-6 w-full lg:col-span-2 h-auto lg:h-[740px] justify-between">
                        {secondaryPosts.map((post, index) => (
                            <motion.div
                                key={post.id || index}
                                variants={itemVariants}
                                className="w-full h-auto min-h-[320px] sm:min-h-[345px] lg:h-[calc(50%-12px)]"
                            >
                                <article className="h-full">
                                    <a
                                        href={`/post/${post.slug}`}
                                        className={`group flex flex-col justify-between overflow-hidden transition-all duration-300 h-full p-4 sm:p-5 rounded-[22px] sm:rounded-[24px] bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 w-full ${data?.class_card || ""}`}
                                    >
                                        {/* Imagen con padding respecto al contenedor y rounded en todas sus esquinas */}
                                        <div className="relative w-full h-40 sm:h-44 lg:h-[185px] overflow-hidden rounded-[14px] sm:rounded-[18px] bg-neutral-100 shrink-0">
                                            <img
                                                src={
                                                    post?.image
                                                        ? `/storage/images/post/${post.image}`
                                                        : "/assets/img/noimage/no_img.jpg"
                                                }
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                alt={post?.title || post?.name}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = "/assets/img/noimage/no_img.jpg";
                                                }}
                                            />
                                        </div>

                                        {/* Contenido inferior: distribución horizontal entre texto y flecha */}
                                        <div className="pt-3.5 sm:pt-4 flex items-center justify-between gap-3.5 flex-grow">
                                            <div className="flex flex-col justify-between h-full flex-grow min-w-0">
                                                <div>
                                                    {/* Categoría: texto uppercase #60a9be */}
                                                    <span className="block text-base font-bold font-title tracking-normal text-[#2e515b] mb-1.5">
                                                        {post?.category?.name || "Noticias"}
                                                    </span>

                                                    {/* Título con font-title */}
                                                    <h4 className="text-base sm:text-lg lg:text-[19px] font-bold font-title text-[#2e515b] group-hover:text-[#60a9be] transition-colors duration-300 leading-snug line-clamp-2 mb-2">
                                                        {post.title || post.name}
                                                    </h4>
                                                </div>

                                                {/* Fecha y Tiempo de lectura */}
                                                <div className="flex items-center gap-3 sm:gap-4 text-sm sm:text-base text-gray-400 font-medium mt-auto pt-2">
                                                    <span className="flex items-center gap-1.5 shrink-0">
                                                        <Calendar className="w-3.5 h-3.5 text-[#60a9be]" />
                                                        {formatDate(post?.created_at || post?.post_date)}
                                                    </span>
                                                    <span className="flex items-center gap-1.5 shrink-0">
                                                        <Clock className="w-3.5 h-3.5 text-[#60a9be]" />
                                                        {calculateReadTime(post?.description)}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Botón circular con flecha ubicado al lateral derecho centrado verticalmente */}
                                            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#60a9be] group-hover:bg-[#2e515b] text-white flex items-center justify-center transition-colors duration-300 shadow-sm shrink-0 self-end">
                                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                                            </div>
                                        </div>
                                    </a>
                                </article>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BlogSectionMicjc;
