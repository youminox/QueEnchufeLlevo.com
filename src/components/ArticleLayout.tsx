import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(article.type === "transactional" && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : "Modelos recomendados en Amazon"
          : "Adaptadores y cargadores recomendados",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-16">
        {/* Editorial Hero Header — Dual Variant (With Image vs Typographic Without Image) */}
        <header className="border-b border-[#162130]/10 bg-[#f2c598]/55 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#3a495c]">
              <Link href="/" className="hover:text-[#162130]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#162130]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#162130] line-clamp-1">{article.title}</span>
            </nav>

            <div className={`mt-6 grid gap-8 ${showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
              <div className={showImage ? "lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#162130] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#f2c598]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#162130]">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#162130]">
                      Guía de Viaje
                    </span>
                  )}
                  <span className="font-mono text-[11px] font-bold text-[#3a495c]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-display text-3xl font-black leading-[1.08] tracking-tight text-[#162130] sm:text-5xl">
                  {article.title}
                </h1>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#243245]">
                  {article.metaDescription}
                </p>

                {/* Affiliate Transparency Notice */}
                <p className="mt-4 rounded-2xl border border-[#162130]/12 bg-white/75 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#3a495c]">
                  <strong>Transparencia editorial:</strong> Como Afiliado de Amazon, {SITE_NAME} obtiene ingresos por compras adscritas que cumplen los requisitos aplicables en Amazon España y Amazon USA/Latam, sin coste adicional para ti.{" "}
                  <Link href="/aviso-afiliados-amazon/" className="underline font-bold text-[#162130]">
                    Más información
                  </Link>
                  .
                </p>
              </div>

              {showImage && article.image && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Optional Technical Electrical Spec Badge (Ideal for no-image country & technical guides) */}
            {article.plugSpecBadge && (
              <div className="mt-7 grid gap-3 rounded-3xl border border-[#162130]/12 bg-white/85 p-4 sm:grid-cols-2 lg:grid-cols-4">
                {article.plugSpecBadge.plugTypes && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-[#5d6c7e]">
                      Tipos de Enchufe IEC
                    </span>
                    <span className="font-display text-sm font-black text-[#162130]">
                      {article.plugSpecBadge.plugTypes}
                    </span>
                  </div>
                )}
                {article.plugSpecBadge.voltage && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-[#5d6c7e]">
                      Voltaje / Frecuencia
                    </span>
                    <span className="font-display text-sm font-black text-[#162130]">
                      {article.plugSpecBadge.voltage}
                      {article.plugSpecBadge.frequency ? ` · ${article.plugSpecBadge.frequency}` : ""}
                    </span>
                  </div>
                )}
                {article.plugSpecBadge.adapterNeededFromSpain && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-[#5d6c7e]">
                      Desde España (230V C/F)
                    </span>
                    <span className="text-xs font-bold text-[#162130]">
                      {article.plugSpecBadge.adapterNeededFromSpain}
                    </span>
                  </div>
                )}
                {article.plugSpecBadge.adapterNeededFromLatamUS && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-[#5d6c7e]">
                      Desde EE. UU. / Latam
                    </span>
                    <span className="text-xs font-bold text-[#162130]">
                      {article.plugSpecBadge.adapterNeededFromLatamUS}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        {/* Main Content + Sticky Sidebar TOC */}
        <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Direct Answer / Quick Verdict Box (Snippet Optimized) */}
            <section className="rounded-3xl border-l-4 border-[#d95d39] bg-white p-6 shadow-xs">
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#d95d39]">
                {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
              </p>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#162130]">
                {article.directAnswer}
              </p>
              {article.plugSpecBadge?.keyAlert && (
                <p className="mt-3 rounded-xl bg-[#fff6ef] px-3.5 py-2 text-xs font-bold text-[#9b462c]">
                  ⚠️ Alerta técnica: {article.plugSpecBadge.keyAlert}
                </p>
              )}
            </section>

            {/* Mobile TOC */}
            {tocItems.length > 0 && (
              <details className="rounded-2xl border border-[#e6d7c6] bg-white p-4 lg:hidden">
                <summary className="font-display text-sm font-black text-[#162130] cursor-pointer">
                  📑 Índice de contenidos ({tocItems.length} secciones)
                </summary>
                <ol className="mt-3 space-y-2 text-xs font-semibold text-[#3a495c]">
                  {tocItems.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="hover:text-[#d95d39] hover:underline">
                        {i + 1}. {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {/* Above-the-fold Comparison Table */}
            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="tabla-comparativa" className="scroll-mt-24 space-y-3">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162130]">
                  {article.comparisonTable.caption || "Tabla Comparativa Rápida"}
                </h2>
                <div className="qell-table-wrap">
                  <table className="qell-table">
                    <thead>
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#162130]" : ""}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Amazon Products Section (For Transactional articles above body, for Informational contextual) */}
            {article.type === "transactional" && article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162130] sm:text-3xl">
                  {article.transactionalSubtype === "single-product"
                    ? "Análisis del Modelo y Alternativas Directas en Amazon"
                    : "Modelos Analizados y Recomendados en Amazon"}
                </h2>
                <div className="space-y-5">
                  {article.products.map((prod, idx) => (
                    <AmazonProductCard key={prod.name} product={prod} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {/* Editorial Sections */}
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  {sec.level === 3 ? (
                    <h3 className="font-display text-xl font-black tracking-tight text-[#162130]">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="font-display text-2xl font-black tracking-tight text-[#162130] sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs?.map((p, pIdx) => (
                    <p key={pIdx} className="text-[15px] leading-relaxed text-[#243245]">
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 rounded-2xl border border-[#e6d7c6] bg-white p-5 text-sm text-[#243245]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5">
                          <span className="font-black text-[#d95d39]">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-2xl border border-[#f2c598] bg-[#fff8f0] p-4">
                      <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#d95d39]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#162130]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (
                    <div className="qell-table-wrap">
                      <table className="qell-table">
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#162130]" : ""}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            {/* Contextual Amazon Products for Informational Guides */}
            {article.type === "informational" && article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162130]">
                  Adaptadores y Equipos Recomendados en Amazon
                </h2>
                <div className="space-y-5">
                  {article.products.map((prod) => (
                    <AmazonProductCard key={prod.name} product={prod} />
                  ))}
                </div>
              </section>
            )}

            {/* Buyer's Guide (Transactional) */}
            {article.buyersGuide && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 rounded-3xl border border-[#e6d7c6] bg-white p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162130]">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[15px] leading-relaxed text-[#243245]">
                    {p}
                  </p>
                ))}
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#162130]">
                  Preguntas Frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-[#e6d7c6] bg-white p-5"
                    >
                      <summary className="flex items-center justify-between gap-3 font-display text-base font-black text-[#162130] cursor-pointer list-none">
                        <span>{faq.question}</span>
                        <span className="shrink-0 text-[#d95d39] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#3a495c]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Author & Editorial Methodology Box */}
            <section className="rounded-3xl border border-[#e6d7c6] bg-[#f6ede2] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#d95d39]">
                    Equipo Editorial y Verificación Técnica
                  </span>
                  <p className="mt-1 font-display text-lg font-black text-[#162130]">
                    Revisado por{" "}
                    <Link href="/carlos-eden-lingan-borja/" className="underline hover:text-[#d95d39]">
                      {LEGAL_OWNER.name}
                    </Link>
                  </p>
                </div>
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#162130] px-4 py-2 text-xs font-extrabold text-[#faf5ee] hover:bg-[#24364d]"
                >
                  Cómo evaluamos productos →
                </Link>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#3a495c]">
                Contrastamos cada estándar IEC (Tipos A–O), voltajes de red y fichas técnicas oficiales de fabricantes (TESSAN, EPICKA, SKROSS, Anker, UGREEN, Baseus, Belkin, BESTEK y Ceptics) antes de publicar cada guía en {SITE_NAME}.
              </p>
            </section>
          </div>

          {/* Right Sticky Sidebar: TOC + Interactive Calculator CTA + Dynamic Published Related */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {tocItems.length > 0 && (
                <div className="hidden rounded-3xl border border-[#e6d7c6] bg-white p-5 lg:block">
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5d6c7e]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-semibold text-[#3a495c]">
                    {tocItems.map((t, i) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="hover:text-[#d95d39] transition-colors">
                          {i + 1}. {t.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="rounded-3xl bg-[#162130] p-5 text-[#faf5ee]">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#f2c598]">
                  Herramienta Gratuita
                </span>
                <p className="mt-1 font-display text-lg font-black text-white">
                  ¿Tienes dudas con tu destino?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#d9e1eb]/85">
                  Comprueba el enchufe, voltaje y frecuencia entre tu país de salida y cualquiera de los +195 países del mundo.
                </p>
                <Link
                  href="/calculadora/"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#f2c598] px-4 py-2.5 text-xs font-black text-[#162130] hover:bg-white transition-colors"
                >
                  Abrir Calculadora Origen → Destino
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#e6d7c6] bg-white p-5">
                  <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#5d6c7e]">
                    Guías Relacionadas Activas
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((r) => (
                      <li key={r.slug} className="border-b border-[#f0e4d6] pb-3 last:border-none last:pb-0">
                        <Link
                          href={`/${r.slug}/`}
                          className="group block text-xs font-bold leading-snug text-[#162130] hover:text-[#d95d39]"
                        >
                          {r.title}
                        </Link>
                        <span className="mt-1 block font-mono text-[10px] text-[#5d6c7e]">
                          {r.type === "transactional" ? "Comparativa Amazon" : "Guía Técnica"} · {r.readTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
