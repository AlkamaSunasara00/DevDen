import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { DynamicIcon } from "@/components/icon-map";

export function ToolCard({ tool, usageCount = 0 }) {
  return (
    <article className="tool-card">
      <div className="tool-card__topline">
        <span className="badge">{tool.category}</span>
        <span className="usage-pill">{usageCount} opens</span>
      </div>

      <div className="tool-card__header">
        <ViewTransition name={`tool-card-${tool.slug}`}>
          <div className={`tool-card__icon tool-card__icon--${tool.accent}`}>
            <DynamicIcon name={tool.icon} />
          </div>
        </ViewTransition>

        <div className="tool-card__meta">
          <h3 className="tool-card__name">{tool.name}</h3>
          <p>{tool.description}</p>
        </div>
      </div>

      <div className="tool-card__footer">
        <div className="tool-card__chips">
          {tool.tags.slice(0, 2).map((tag) => (
            <span className="pill pill--muted" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <Link
          className="button button--secondary tool-card__action"
          href={tool.href}
          transitionTypes={["tool-open"]}
        >
          <span>Open</span>
          <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
