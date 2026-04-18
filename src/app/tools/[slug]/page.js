import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { ToolRoute } from "@/components/tool-route";
import { getToolBySlug, toolRegistry } from "@/lib/tool-data";

export function generateStaticParams() {
  return toolRegistry.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
    };
  }

  return {
    title: tool.name,
    description: tool.description,
    openGraph: {
      title: `${tool.name} | DevDen`,
      description: tool.description,
    },
    twitter: {
      title: `${tool.name} | DevDen`,
      description: tool.description,
    },
  };
}

export default async function ToolPage({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return (
    <ViewTransition name={`tool-page-${tool.slug}`}>
      <ToolRoute tool={tool} />
    </ViewTransition>
  );
}
