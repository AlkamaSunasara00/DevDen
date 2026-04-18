"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { mobileCategoryNav, navGroups, siteConfig } from "@/lib/tool-data";
import { DynamicIcon } from "@/components/icon-map";

export function MobileChrome() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="mobile-topbar mobile-only">
        <Link className="brand-lockup brand-lockup--compact" href="/">
          <span className="brand-lockup__badge">
            <DynamicIcon className="brand-lockup__icon" name="Zap" />
          </span>
          <span>
            <strong>{siteConfig.name}</strong>
            <small>Utility Suite</small>
          </span>
        </Link>

        <button
          aria-expanded={isOpen}
          className="icon-button"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          <DynamicIcon name="Menu" />
        </button>
      </header>

      {isOpen ? (
        <div className="mobile-drawer mobile-only">
          <div className="mobile-drawer__panel">
            {navGroups.map((group) => (
              <section className="mobile-drawer__section" key={group.id}>
                <p className="mobile-drawer__label">{group.label}</p>
                {group.links.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href;

                  return (
                    <Link
                      className={`nav-link ${isActive ? "nav-link--active" : ""}`}
                      href={link.href}
                      key={link.href}
                      onClick={() => setIsOpen(false)}
                      transitionTypes={["tool-open"]}
                    >
                      <DynamicIcon className="nav-link__icon" name={link.icon} />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </section>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");

  return (
    <nav className="mobile-bottom-nav mobile-only" aria-label="Quick categories">
      <Link
        className={`mobile-bottom-nav__link ${pathname === "/" ? "mobile-bottom-nav__link--active" : ""}`}
        href="/"
      >
        <DynamicIcon name="LayoutGrid" />
        <span>Home</span>
      </Link>

      {mobileCategoryNav.map((item) => {
        const isActive =
          pathname === "/" &&
          activeCategory === item.href.split("category=")[1];

        return (
          <Link
            className={`mobile-bottom-nav__link ${isActive ? "mobile-bottom-nav__link--active" : ""}`}
            href={item.href}
            key={item.href}
          >
            <DynamicIcon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
