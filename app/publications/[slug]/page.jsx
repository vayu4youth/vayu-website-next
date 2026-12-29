import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, BadgeCheck, Calendar, ChevronDown, Clock, User } from "lucide-react";
import { getAllArticles, getArticle, toCard, formatDate } from "@/lib/publications/articles";
import { getCategory } from "@/lib/publications/categories";
import FadeIn from "@/components/publications/FadeIn";
import ArticleCard from "@/components/publications/ArticleCard";

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const article = getArticle(slug);
    if (!article) return {};
    return {
        title: `${article.title} – VAYU Publications`,
        description: article.summary || undefined,
        openGraph: {
            title: article.title,
            description: article.summary || undefined,
            type: "article",
            images: [article.thumbnail || "/images/publications/vayu-publications.png"],
        },
    };
}

// Splits a closing "## Sources", "## References" or "## Works Cited" section off the article so it can be
// shown collapsed. Articles without one are returned unchanged.
function splitSources(content) {
    const match = content.match(/^##[ \t]+(Sources|References|Works Cited)[ \t]*\r?\n([\s\S]*)$/im);
    if (!match || /^#{1,2}[ \t]/m.test(match[2])) return { body: content, sources: null };
    return {
        body: content.slice(0, match.index),
        sources: {
            title: match[1],
            content: match[2],
            count: (match[2].match(/^(?:[-*+]|\d+[.)])[ \t]/gm) || []).length,
        },
    };
}

// External links open in a new tab; internal links stay in the site.
const markdownComponents = {
    a: ({ href = "", children }) =>
        /^https?:\/\//.test(href) ? (
            <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
        ) : (
            <Link href={href}>{children}</Link>
        ),
};

export default async function ArticlePage({ params }) {
    const { slug } = await params;
    const article = getArticle(slug);
    if (!article) notFound();

    const { body, sources } = splitSources(article.content);
    const cats = article.categories.map(getCategory).filter(Boolean);
    const more = getAllArticles().filter((a) => a.slug !== slug).slice(0, 3).map(toCard);

    return (
        <div className="w-full bg-surface min-h-screen">
            <section className="hero px-6 pt-10 pb-14 md:pt-14 md:pb-20 bg-linear-to-br from-glow to-orange-50">
                <div className="max-w-3xl mx-auto">
                    <FadeIn>
                        <Link
                            href="/publications"
                            className="inline-flex items-center gap-2 text-maroon hover:text-crimson font-semibold font-['Playfair_Display'] mb-8 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" /> Publications
                        </Link>

                        {cats.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {cats.map((cat) => (
                                    <Link
                                        key={cat.slug}
                                        href={`/publications?category=${cat.slug}`}
                                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-veil/60 backdrop-blur-sm border border-[#F09304]/30 text-sm font-bold text-ember hover:bg-veil/80 transition-colors font-['Nunito']"
                                    >
                                        <cat.icon className="w-4 h-4" /> {cat.name}
                                    </Link>
                                ))}
                            </div>
                        )}

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-maroon font-['Playfair_Display']">
                            {article.title}
                        </h1>

                        {article.summary && (
                            <p className="text-xl md:text-2xl italic leading-relaxed text-crimson font-['Source_Sans_3'] mb-8">
                                {article.summary}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-[#F09304]/50 dark:border-white/15 text-ember font-['Nunito'] font-semibold">
                            {article.author && (
                                <span className="inline-flex items-center gap-2"><User className="w-4 h-4" /> {article.author}</span>
                            )}
                            {article.reviewer && (
                                <span className="inline-flex items-center gap-2"><BadgeCheck className="w-4 h-4" /> Reviewed by {article.reviewer}</span>
                            )}
                            {article.date && (
                                <span className="inline-flex items-center gap-2"><Calendar className="w-4 h-4" /> {formatDate(article.date)}</span>
                            )}
                            <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4" /> {article.readingMinutes} min read</span>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {article.thumbnail && (
                <div className="px-6 -mt-8 md:-mt-10">
                    <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-orange-100 shadow-lg">
                        <img src={article.thumbnail} alt="" className="w-full max-h-[480px] object-cover" />
                    </div>
                </div>
            )}

            <article className="px-6 py-12 md:py-16">
                <FadeIn delay={0.2} className="max-w-3xl mx-auto article-body">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                        {body}
                    </ReactMarkdown>

                    {sources && (
                        <details className="article-sources group">
                            <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer rounded-2xl list-none [&::-webkit-details-marker]:hidden hover:text-ember transition-colors">
                                <span className="font-semibold font-['Playfair_Display']">
                                    {sources.title}
                                    {sources.count > 0 && ` (${sources.count})`}
                                </span>
                                <ChevronDown className="w-5 h-5 shrink-0 text-ember transition-transform duration-300 group-open:rotate-180" />
                            </summary>
                            <div className="px-6 pt-3 pb-6">
                                <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                                    {sources.content}
                                </ReactMarkdown>
                            </div>
                        </details>
                    )}
                </FadeIn>
            </article>

            <section className="px-6 pb-20">
                <div className="max-w-6xl mx-auto pt-16 border-t border-dashed border-[#F09304]/40">
                    {more.length > 0 && (
                        <>
                            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-maroon font-['Playfair_Display']">
                                Keep Reading
                            </h2>
                            <div className="flex flex-wrap justify-center gap-8 mb-12">
                                {more.map((a) => (
                                    <div key={a.slug} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]">
                                        <ArticleCard article={a} />
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                    <div className="flex justify-center">
                        <Link
                            href="/publications"
                            className="px-8 py-4 bg-[#D7572A] text-white rounded-full font-['Playfair_Display'] hover:bg-[#DE6A10] transition-colors flex items-center gap-2"
                        >
                            All Articles <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
