"use client";

import Link from "next/link";
import { useEffect } from "react";
import { DynamicIcon } from "@/components/icon-map";
import { ToolRenderer } from "@/components/tools";
import { registerToolVisit } from "@/lib/storage";

export function ToolRoute({ tool }) {
  useEffect(() => {
    registerToolVisit(tool.slug);
  }, [tool.slug]);

  return (
    <div className="page-stack">
      <header className="tool-route-header">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>{tool.group}</span>
          <span>/</span>
          <span>{tool.name}</span>
        </nav>

        <div className="tool-hero">
          <div className={`tool-hero__icon tool-hero__icon--${tool.accent}`}>
            <DynamicIcon name={tool.icon} />
          </div>
          <div className="tool-hero__copy">
            <div className="tool-hero__row">
              <h1>{tool.name}</h1>
              <span className="badge">{tool.category}</span>
            </div>
            <p>{tool.description}</p>
          </div>
          <div className="tool-hero__meta">
            <span className="pill pill--muted">{tool.group}</span>
            <span className="pill pill--muted">{tool.tags[0]}</span>
          </div>
        </div>
      </header>

      <ToolRenderer tool={tool} />
    </div>
  );
}
