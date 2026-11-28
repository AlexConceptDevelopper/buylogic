import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { articles } from "../data/articles";

const LEGACY_REDIRECTS: Record<string, string> = {
  "calculer-stock-securite-fournisseur-rupture":
    "/blog/calculer-stock-securite-fournisseur",
  "fournisseur-fiable-indicateur-otif-pme":
    "/blog/mesurer-performance-fournisseur-indicateur-otif-pme",
};

function extractIllustrationSrc(htmlContent: string): string | null {
  const match = htmlContent.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : null;
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();

  if (slug && LEGACY_REDIRECTS[slug]) {
    return <Navigate to={LEGACY_REDIRECTS[slug]} replace />;
  }

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-6 text-center">
        <Helmet>
          <title>Article introuvable | BuyLogic</title>
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <h1 className="text-2xl font-bold mb-4">
          Oups, cet article n'existe pas.
        </h1>
        <Link to="/blog" className="text-cyan-400 hover:underline">
          &larr; Retourner au blog
        </Link>
      </div>
    );
  }

  const currentUrl = `https://www.buylogic.fr/blog/${article.slug}`;
  const inlineImage = extractIllustrationSrc(article.content);
  const ogImage = inlineImage
    ? inlineImage.startsWith("http")
      ? inlineImage
      : `https://www.buylogic.fr${inlineImage.startsWith("/") ? "" : "/"}${inlineImage}`
    : "https://www.buylogic.fr/logo.png";

  const encodedTitle = encodeURIComponent(article.title);
  const encodedUrl = encodeURIComponent(currentUrl);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-400 selection:text-slate-950">
      <Helmet>
        <title>{article.title} | Blog BuyLogic</title>
        <meta name="description" content={article.description} />
        <link rel="canonical" href={currentUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="BuyLogic" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.description} />
        <meta name="twitter:image" content={ogImage} />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": currentUrl,
            },
            headline: article.title,
            description: article.description,
            image: ogImage,
            datePublished: article.date,
            author: {
              "@type": "Organization",
              name: "BuyLogic",
            },
            publisher: {
              "@type": "Organization",
              name: "BuyLogic",
              logo: {
                "@type": "ImageObject",
                url: "https://www.buylogic.fr/logo.png",
              },
            },
          })}
        </script>
      </Helmet>

      <Navbar />

      <main className="grow py-16 px-6">
        <article className="mx-auto max-w-6xl">
          <Link
            to="/blog"
            className="text-sm font-semibold text-cyan-400 hover:underline mb-8 inline-flex items-center gap-2"
          >
            <span>&larr;</span> Retour aux articles
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mb-6">
            <span className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 font-medium text-cyan-400">
              {article.category}
            </span>
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl mb-8 leading-tight">
            {article.title}
          </h1>

          <div
            className="prose prose-invert max-w-none text-slate-300 space-y-6 leading-relaxed pt-6 border-t border-white/10 text-lg sm:text-xl"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-6 p-8 rounded-3xl bg-linear-to-r from-slate-900 via-slate-900 to-cyan-950/40 border shadow-2xl">
            <div>
              <span className="text-white font-bold text-lg block mb-1">
                Vous avez trouvé cet article utile ?
              </span>
              <p className="text-slate-400 text-sm">
                Partagez-le avec votre réseau et vos collaborateurs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-[#0A66C2]/20 hover:bg-[#0A66C2]/40 text-[#0A66C2] border border-[#0A66C2]/30 transition-colors font-semibold text-sm flex items-center gap-2"
              >
                LinkedIn
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-[#1877F2]/20 hover:bg-[#1877F2]/40 text-[#1877F2] border border-[#1877F2]/30 transition-colors font-semibold text-sm flex items-center gap-2"
              >
                Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors font-semibold text-sm flex items-center gap-2"
              >
                X (Twitter)
              </a>
              <a
                href={`mailto:?subject=${encodedTitle}&body=Découvre cet article intéressant : ${currentUrl}`}
                className="px-4 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 transition-colors font-semibold text-sm flex items-center gap-2"
              >
                E-mail
              </a>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}