import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const p = Number(page);
  if (!Number.isInteger(p) || p < 2) return { title: "Página no encontrada" };
  return {
    title: `Guías y Comparativas de Viaje — Página ${p}`,
    description: `Página ${p} del índice de guías y comparativas activas de QueEnchufeLlevo.com.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${p}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 2) notFound();

  const all = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(all.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = all.slice(start, start + ITEMS_PER_HUB_PAGE);

  return (
    <section className="py-10 sm:py-14">
      <div className="wrap">
        <h1 className="font-display text-3xl font-black tracking-tight text-[#162130] sm:text-4xl">
          Todas las Guías y Comparativas — Página {pageNum}
        </h1>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="qell-card flex flex-col justify-between rounded-3xl border border-[#e6d7c6] bg-white p-5"
            >
              <div>
                <span className="rounded-full bg-[#faf5ee] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#162130]">
                  {item.type === "transactional" && item.transactionalSubtype
                    ? SUBTYPE_LABELS[item.transactionalSubtype]
                    : "Guía de Viaje"}
                </span>
                <h2 className="mt-3 font-display text-lg font-black leading-snug text-[#162130]">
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
            </Link>
          ))}
        </div>

        <nav aria-label="Paginación de guías" className="mt-10 flex flex-wrap justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={p === 1 ? "/guias/" : `/guias/pagina/${p}/`}
              className={`rounded-full px-4 py-2 text-xs font-extrabold ${
                p === pageNum
                  ? "bg-[#162130] text-[#faf5ee]"
                  : "border border-[#e6d7c6] bg-white text-[#162130]"
              }`}
            >
              Página {p}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
