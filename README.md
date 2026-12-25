# QueEnchufeLlevo.com

Guía técnica en español dirigida a viajeros para comprobar la compatibilidad de enchufes (Tipos A–O IEC), voltaje (100V–240V) y frecuencia (50/60 Hz) entre más de 195 países del mundo, con calculadora interactiva Origen → Destino y comparativas verificadas de adaptadores universales GaN, convertidores de voltaje 220V ↔ 110V, cargadores multipuerto, power banks aptas para avión (`< 100 Wh`), regletas para cruceros y cables USB-C en Amazon España (`charlielingan-21`) y Amazon USA/Latam (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`).
- **Artículos totales:** 230 (130 transaccionales + 100 informativos, 0% canibalización).
- **Imágenes WebP:** 20 fotografías realistas `< 100 KB` (`gpt-image-2.5-flare`, `quality: "low"`, `sharp` 840×560) en artículos transaccionales de la Ola Inicial.
- **Bóveda ISR (`revalidate = 86400`):** 46 artículos activos Día 1 (20%) + 184 artículos en bóveda (80%) liberados progresivamente día a día (20% mensual durante 4 meses).
- **Comandos útiles:**
  - `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda.
  - `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
  - `node scripts/validate-seo-plan.mjs` — Auditar plan maestro SEO.
  - `node scripts/validate-articles.mjs` — Validar extensión, tablas, Amazon y cero clichés de IA.
  - `node scripts/audit-site.mjs` — Auditoría técnica integral SEO, imágenes, AdSense, Amazon y página de propietario.

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`).
