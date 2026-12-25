#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json from src/content/articles/*.json,
 * computes exact wordCount & readTime, and syncs status: "completed" in data/seo-plan.json.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

function countWordsInString(str) {
  if (!str || typeof str !== "string") return 0;
  return str
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function computeArticleWordCount(a) {
  let total = 0;
  total += countWordsInString(a.title);
  total += countWordsInString(a.directAnswer);
  if (a.comparisonTable) {
    total += countWordsInString(a.comparisonTable.caption);
    for (const h of a.comparisonTable.headers || []) total += countWordsInString(h);
    for (const r of a.comparisonTable.rows || []) {
      for (const c of r) total += countWordsInString(c);
    }
  }
  for (const prod of a.products || []) {
    total += countWordsInString(prod.name);
    total += countWordsInString(prod.bestFor);
    total += countWordsInString(prod.analysis);
    for (const s of prod.keySpecs || []) total += countWordsInString(s);
    for (const p of prod.pros || []) total += countWordsInString(p);
    for (const c of prod.cons || []) total += countWordsInString(c);
  }
  for (const sec of a.sections || []) {
    total += countWordsInString(sec.heading);
    for (const p of sec.paragraphs || []) total += countWordsInString(p);
    for (const b of sec.bullets || []) total += countWordsInString(b);
    if (sec.callout) {
      total += countWordsInString(sec.callout.label);
      total += countWordsInString(sec.callout.text);
    }
    if (sec.table) {
      total += countWordsInString(sec.table.caption);
      for (const h of sec.table.headers || []) total += countWordsInString(h);
      for (const r of sec.table.rows || []) {
        for (const c of r) total += countWordsInString(c);
      }
    }
  }
  if (a.buyersGuide) {
    total += countWordsInString(a.buyersGuide.heading);
    for (const p of a.buyersGuide.paragraphs || []) total += countWordsInString(p);
  }
  for (const faq of a.faqs || []) {
    total += countWordsInString(faq.question);
    total += countWordsInString(faq.answer);
  }
  return total;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  fs.mkdirSync(ARTICLES_DIR, { recursive: true });
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const planBySlug = new Map(plan.map((p) => [p.slug, p]));

  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const indexEntries = [];
  const completedSlugs = new Set();

  for (const f of files) {
    const fp = path.join(ARTICLES_DIR, f);
    const a = JSON.parse(fs.readFileSync(fp, "utf8"));
    const p = planBySlug.get(a.slug);
    const wc = computeArticleWordCount(a);
    const readTime = `${Math.max(4, Math.ceil(wc / 210))} min de lectura`;

    let dirty = false;
    if (a.wordCount !== wc) {
      a.wordCount = wc;
      dirty = true;
    }
    if (a.readTime !== readTime) {
      a.readTime = readTime;
      dirty = true;
    }
    if (p) {
      if (a.seoStatus !== p.seoStatus) {
        a.seoStatus = p.seoStatus;
        dirty = true;
      }
      if (a.releaseAt !== p.releaseAt) {
        a.releaseAt = p.releaseAt;
        a.publishedAt = p.releaseAt;
        a.updatedAt = p.releaseAt;
        dirty = true;
      }
      const expectedImg = p.requiresImage ? `/images/articles/${p.slug}.webp` : null;
      if (a.requiresImage !== p.requiresImage || a.image !== expectedImg) {
        a.requiresImage = p.requiresImage;
        a.image = expectedImg;
        a.imageWidth = expectedImg ? 840 : null;
        a.imageHeight = expectedImg ? 560 : null;
        dirty = true;
      }
    }
    if (dirty) {
      fs.writeFileSync(fp, JSON.stringify(a, null, 2) + "\n", "utf8");
    }

    const minReq = a.type === "transactional" ? 1100 : 850;
    if (wc >= minReq) completedSlugs.add(a.slug);

    indexEntries.push({
      slug: a.slug,
      type: a.type,
      transactionalSubtype: a.transactionalSubtype ?? null,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: wc,
      requiresImage: Boolean(a.requiresImage),
      image: a.image || null,
      imageWidth: a.image ? a.imageWidth || 840 : null,
      imageHeight: a.image ? a.imageHeight || 560 : null,
      imageAlt: a.image ? a.imageAlt || a.title : null,
      readTime,
      seoStatus: a.seoStatus,
      releaseAt: a.releaseAt,
      publishedAt: a.publishedAt || a.releaseAt,
      updatedAt: a.updatedAt || a.releaseAt,
    });
  }

  for (const item of plan) {
    item.status = completedSlugs.has(item.slug) ? "completed" : "pending";
  }

  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((x) => "  " + JSON.stringify(x)).join(",\n") + "\n]\n",
    "utf8"
  );
  fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + "\n", "utf8");

  console.log(
    `Rebuilt data/article-index.json (${indexEntries.length} files). Plan status: ${completedSlugs.size}/${plan.length} completed.`
  );
}
