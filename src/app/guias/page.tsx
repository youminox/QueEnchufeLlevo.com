import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Enchufes y Adaptadores`,
  description: `Índice completo de guías activas de ${SITE_DOMAIN}: países, adaptadores universales GaN, convertidores de voltaje 220V↔110V, cargadores y power banks.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasIndexPage() {
  const all = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const pageItems = all.slice(0, ITEMS_PER_HUB_PAGE);
  const totalPages = Math.max(1, Math.ceil(all.length / ITEMS_PER_HUB_PAGE));

  return (
    <section className="py-10 sm:py-14">
      <div className="wrap">
        <div className="rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#162130] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f2c598]">
            {all.length} publicaciones activas hoy
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            Todas las Guías y Comparativas
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-extrabold text-[#162130] hover:bg-[#162130] hover:text-white transition-colors"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="qell-card group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6d7c6] bg-white"
            >
              {item.requiresImage && item.image && (
                <div className="overflow-hidden bg-[#f2c598]/30">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="rounded-full bg-[#faf5ee] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#162130]">
                    {item.type === "transactional" && item.transactionalSubtype
                      ? SUBTYPE_LABELS[item.transactionalSubtype]
                      : "Guía de Viaje"}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-black leading-snug text-[#162130] group-hover:text-[#d95d39]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#3a495c] line-clamp-3">
                    {item.metaDescription}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#f0e4d6] pt-3 text-xs font-bold text-[#162130]">
                  <span>{item.readTime}</span>
                  <span>Leer →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav aria-label="Paginación de guías" className="mt-10 flex flex-wrap justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
                className={`rounded-full px-4 py-2 text-xs font-extrabold ${
                  p === 1
                    ? "bg-[#162130] text-[#faf5ee]"
                    : "border border-[#e6d7c6] bg-white text-[#162130] hover:border-[#162130]"
                }`}
              >
                Página {p}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
