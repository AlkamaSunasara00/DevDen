"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navGroups, siteConfig } from "@/lib/tool-data";
import { DynamicIcon } from "@/components/icon-map";

export function SidebarNav({ compact = false, onToggleCompact }) {
  const pathname = usePathname();
  const [collapsedSections, setCollapsedSections] = useState({});

  return (
    <aside className={`sidebar desktop-only ${compact ? "sidebar--compact" : ""}`}>
      <div className="sidebar__inner">
        <div className="sidebar-topbar">
          <Link className="brand-lockup" href="/" title={siteConfig.name}>
            <span className="brand-lockup__badge">
              <DynamicIcon className="brand-lockup__icon" name="Zap" />
            </span>
            {!compact ? (
              <span>
                <strong>{siteConfig.name}</strong>
                <small>{siteConfig.tagline}</small>
              </span>
            ) : null}
          </Link>

          <button
            aria-label={compact ? "Expand sidebar" : "Compact sidebar"}
            className="icon-button sidebar-compact-toggle"
            onClick={onToggleCompact}
            type="button"
          >
            <DynamicIcon name={compact ? "PanelLeftOpen" : "PanelLeftClose"} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navGroups.map((section) => {
            const isCollapsed = collapsedSections[section.id] ?? false;

            return (
              <section className="sidebar-section" key={section.id}>
                {!compact ? (
                  <button
                    className="sidebar-section__toggle"
                    onClick={() =>
                      setCollapsedSections((current) => ({
                        ...current,
                        [section.id]: !isCollapsed,
                      }))
                    }
                    type="button"
                  >
                    <span>{section.label}</span>
                    <DynamicIcon
                      className="sidebar-section__chevron"
                      name={isCollapsed ? "ChevronRight" : "ChevronDown"}
                    />
                  </button>
                ) : (
                  <div className="sidebar-section__marker" title={section.label}>
                    <span>{section.label.slice(0, 1)}</span>
                  </div>
                )}

                {!isCollapsed || compact ? (
                  <div className="sidebar-section__links">
                    {section.links.map((link) => {
                      const isActive =
                        link.href === "/"
                          ? pathname === "/"
                          : pathname === link.href;

                      return (
                        <Link
                          className={`nav-link ${isActive ? "nav-link--active" : ""} ${compact ? "nav-link--compact" : ""}`}
                          href={link.href}
                          key={link.href}
                          title={link.label}
                          transitionTypes={["tool-open"]}
                        >
                          <DynamicIcon className="nav-link__icon" name={link.icon} />
                          {!compact ? <span>{link.label}</span> : null}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </section>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <a
            className="footer-link"
            href={siteConfig.githubUrl}
            rel="noreferrer"
            target="_blank"
            title="GitHub"
          >
            <DynamicIcon className="footer-link__icon" name="Github" />
            {!compact ? <span>GitHub</span> : null}
          </a>
          {!compact ? (
            <div className="placeholder-tile">
              <span>Quiet workspace</span>
              <small>Dark, editorial, compact</small>
            </div>
          ) : null}
          <div className="version-pill">{siteConfig.version}</div>
        </div>
      </div>
    </aside>
  );
}
