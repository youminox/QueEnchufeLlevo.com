import Link from "next/link";
import { ITEMS_PER_HUB_PAGE, type ClusterMeta } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  cluster,
  allItems,
  page,
}: {
  cluster: ClusterMeta;
  allItems: ArticleCardDTO[];
  page: number;
}) {
  const totalPages = Math.max(1, Math.ceil(allItems.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = allItems.slice(start, start + ITEMS_PER_HUB_PAGE);

  return (
    <section className="py-10 sm:py-14">
      <div className="wrap">
        <nav aria-label="Migas de pan" className="flex items-center gap-2 text-xs font-semibold text-[#3a495c]">
          <Link href="/" className="hover:text-[#162130]">
            Inicio
          </Link>
          <span>/</span>
          <span className="text-[#162130]">{cluster.shortName}</span>
        </nav>

        <div className="mt-5 rounded-[2.25rem] bg-[#f2c598] p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#162130] text-lg">
              {cluster.icon}
            </span>
            <span className="rounded-full bg-[#162130] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f2c598]">
              {allItems.length} guías activas
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#162130] sm:text-5xl">
            {cluster.name}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#243245]">
            {cluster.description}
          </p>
          <p className="mt-3 font-mono text-xs font-bold text-[#3a495c]">{cluster.badge}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="qell-card group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e6d7c6] bg-white"
            >
              {item.requiresImage && item.image && (
                <div className="relative overflow-hidden bg-[#f2c598]/30">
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
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#faf5ee] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#162130]">
                      {item.type === "transactional" && item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Guía de Viaje"}
                    </span>
                    <span className="font-mono text-[10px] text-[#5d6c7e]">{item.releaseAt}</span>
                  </div>
                  <h2 className="mt-3 font-display text-lg font-black leading-snug text-[#162130] group-hover:text-[#d95d39] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#3a495c] line-clamp-3">
                    {item.metaDescription}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#f0e4d6] pt-3 text-xs font-bold text-[#162130]">
                  <span>{item.readTime}</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">Leer guía →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav aria-label="Paginación de categoría" className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const href =
                p === 1 ? `/categoria/${cluster.id}/` : `/categoria/${cluster.id}/pagina/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors ${
                    p === safePage
                      ? "bg-[#162130] text-[#faf5ee]"
                      : "border border-[#e6d7c6] bg-white text-[#162130] hover:border-[#162130]"
                  }`}
                >
                  Página {p}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </section>
  );
}
