import { X, Clock } from "lucide-react";

export default function ArticleModal({ article, onClose }) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="shimmer-border relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#22140D] p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="sticky top-0 float-right cursor-pointer rounded-full border border-[#C89B6E]/30 bg-[#160D08]/90 p-2 text-[#EADBC8] transition hover:bg-[#331F14]"
          aria-label="Tutup Artikel"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="text-xs font-semibold tracking-[0.2em] text-[#C89B6E] uppercase">
          {article.tag}
        </span>
        <h3 className="font-display mt-2 text-3xl font-bold leading-tight text-[#F7EFE6] sm:text-4xl">
          {article.title}
        </h3>
        <div className="mt-3 flex items-center gap-2 text-xs text-[#EADBC8]/70">
          <Clock className="h-3.5 w-3.5 text-[#C89B6E]" />
          <span>{article.readTime}</span>
        </div>

        <img
          src={article.image}
          alt={article.title}
          className="mt-5 h-56 w-full rounded-2xl object-cover"
        />

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#EADBC8]/90 sm:text-base">
          {article.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2">
              {sec.heading !== "Pendahuluan" && (
                <h4 className="font-display text-xl font-bold text-[#DFB78C]">
                  {sec.heading}
                </h4>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

