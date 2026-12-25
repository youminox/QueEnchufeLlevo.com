import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return { title: "Categoría no encontrada" };

  return {
    title: cluster.seoTitle,
    description: cluster.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${cluster.id}/` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const items = getPublishedArticlesByCluster(cluster.id);
  return <ClusterHubView cluster={cluster} allItems={items} page={1} />;
}
