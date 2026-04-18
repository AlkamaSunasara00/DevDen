"use client";

import Link from "next/link";
import { Clock3, Search } from "lucide-react";
import { startTransition, useDeferredValue, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ToolCard } from "@/components/tool-card";
import { DynamicIcon } from "@/components/icon-map";
import { categoryTabs } from "@/lib/tool-data";
import { getRecentTools, getUsageCounts } from "@/lib/storage";

export function HomeDashboard({ site, tools }) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [manualCategory, setManualCategory] = useState(null);
  const [recentTools, setRecentTools] = useState([]);
  const [usageCounts, setUsageCounts] = useState({});

  const deferredQuery = useDeferredValue(query.trim().toLowerCase());
  const activeCategory = manualCategory ?? searchParams.get("category") ?? "All";

  useEffect(() => {
    function syncStorage() {
      setRecentTools(getRecentTools());
      setUsageCounts(getUsageCounts());
    }

    syncStorage();
    window.addEventListener("storage", syncStorage);
    return () => window.removeEventListener("storage", syncStorage);
  }, []);

  const filteredTools = tools.filter((tool) => {
    const matchesCategory =
      activeCategory === "All" ||
      tool.category === activeCategory ||
      tool.group === activeCategory;

    const matchesQuery =
      !deferredQuery || tool.searchIndex.includes(deferredQuery);

    return matchesCategory && matchesQuery;
  });

  const recentToolCards = recentTools
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter(Boolean);
  const toolCount = tools.length;
  const categoryCount = new Set(tools.map((tool) => tool.group)).size;
  const railTools = (recentToolCards.length ? recentToolCards : filteredTools).slice(0, 3);

  return (
    <div className="page-stack">
      <section className="dashboard-hero">
        <div className="hero dashboard-hero__main">
          <div className="hero__content">
            <p className="eyebrow">Developer Utility Website</p>
            <h1>{site.tagline}</h1>
            <p className="hero__subtitle">{site.subtitle}</p>
          </div>

          <label className="search-shell" htmlFor="tool-search">
            <Search />
            <input
              id="tool-search"
              onChange={(event) =>
                startTransition(() => setQuery(event.target.value))
              }
              placeholder="Search JSON, hashing, markdown, rate limiters..."
              type="search"
              value={query}
            />
            <span className="search-shell__hint">Instant filter</span>
          </label>
        </div>

        <aside className="dashboard-hero__rail">
          <div className="hero-stat">
            <span className="hero-stat__label">Library</span>
            <strong className="hero-stat__value">{toolCount}</strong>
            <span className="hero-stat__meta">tools ready in-browser</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__label">Coverage</span>
            <strong className="hero-stat__value">{categoryCount}</strong>
            <span className="hero-stat__meta">major utility groups</span>
          </div>
          <div className="hero-note">
            <p className="hero-note__title">Quick access</p>
            <div className="hero-rail-list">
              {railTools.map((tool) => (
                <Link className="hero-rail-link" href={tool.href} key={tool.slug}>
                  <span className={`tool-card__icon tool-card__icon--${tool.accent}`}>
                    <DynamicIcon name={tool.icon} />
                  </span>
                  <span className="hero-rail-link__copy">
                    <strong>{tool.shortName}</strong>
                    <small>{tool.group}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {recentToolCards.length ? (
        <section className="page-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Recently Used</p>
              <h2 className="section-title">Jump back into your flow</h2>
            </div>
            <span className="section-chip">
              <Clock3 />
              <span>{recentToolCards.length} recent tools</span>
            </span>
          </div>

          <div className="recent-tools-row">
            {recentToolCards.map((tool) => (
              <Link className="recent-tool" href={tool.href} key={tool.slug}>
                <DynamicIcon className="recent-tool__icon" name={tool.icon} />
                <span>{tool.shortName}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Tool Directory</p>
            <h2 className="section-title">Browse by category</h2>
          </div>
          <span className="section-chip">
            <span>{filteredTools.length} tools</span>
          </span>
        </div>

        <div className="category-tabs" role="tablist" aria-label="Tool categories">
          {categoryTabs.map((tab) => {
            const isActive = tab === activeCategory;

            return (
              <button
                aria-pressed={isActive}
                className={`category-tab ${isActive ? "category-tab--active" : ""}`}
                key={tab}
                onClick={() => setManualCategory(tab)}
                type="button"
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="card-grid card-grid--dashboard">
          {filteredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              usageCount={usageCounts[tool.slug] ?? 0}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
