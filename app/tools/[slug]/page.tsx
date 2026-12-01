import React from "react";
import { KOVA_TOOLS, findToolBySlug } from "@/lib/tools-catalog";
import { ToolDetailClient } from "@/components/tools/ToolDetailClient";

export function generateStaticParams() {
  const slugs = new Set<string>();
  for (const tool of KOVA_TOOLS) {
    slugs.add(tool.slug);
    for (const alias of tool.aliases ?? []) {
      slugs.add(alias);
    }
  }
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = findToolBySlug(slug);
  if (!tool) return { title: "Tool Not Found" };
  return {
    title: tool.name,
    description: tool.description,
  };
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ToolDetailClient slug={slug} />;
}
