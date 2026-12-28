import { Suspense } from "react";
import { getAllArticles, toCard } from "@/lib/publications/articles";
import PublicationsList from "@/components/publications/PublicationsList";
import FadeIn from "@/components/publications/FadeIn";

export default function PublicationsPage() {
    const articles = getAllArticles().map(toCard);

    return (
        <div className="w-full bg-surface min-h-screen">
            <section className="hero px-6 py-16 md:py-20 bg-linear-to-br from-glow to-orange-50">
                <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
                    <FadeIn className="flex-1 text-center md:text-left">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-maroon font-['Playfair_Display']">
                            Publications
                        </h1>
                        <p className="text-xl md:text-2xl italic leading-relaxed text-crimson font-['Source_Sans_3'] max-w-2xl">
                            Articles and essays from the VAYU community on Vedic philosophy, the environment, and health.
                        </p>
                    </FadeIn>
                    <FadeIn delay={0.2} className="shrink-0">
                        <img
                            src="/images/publications/vayu-publications.png"
                            alt="VAYU Publications"
                            className="w-48 h-48 md:w-64 md:h-64 rounded-3xl border border-orange-200 shadow-lg dark:brightness-[.85]"
                        />
                    </FadeIn>
                </div>
            </section>

            <section className="px-6 py-12 md:py-16">
                <div className="max-w-6xl mx-auto">
                    <Suspense fallback={null}>
                        <PublicationsList articles={articles} />
                    </Suspense>
                </div>
            </section>
        </div>
    );
}
