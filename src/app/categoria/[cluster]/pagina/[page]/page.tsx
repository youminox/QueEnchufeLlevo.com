import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) {
    return { title: "Página no encontrada" };
  }

  return {
    title: `${cluster.seoTitle} — Página ${pageNum}`,
    description: cluster.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${cluster.id}/pagina/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const items = getPublishedArticlesByCluster(cluster.id);
  const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  return <ClusterHubView cluster={cluster} allItems={items} page={pageNum} />;
}
