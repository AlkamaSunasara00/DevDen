"use client";

import { useState } from "react";
import { MobileBottomNav, MobileChrome } from "@/components/layout/mobile-nav";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export function AppShell({ children }) {
  const [sidebarCompact, setSidebarCompact] = useState(false);

  return (
    <div
      className={`app-shell ${sidebarCompact ? "app-shell--compact" : ""}`}
      style={{
        "--sidebar-width": sidebarCompact ? "88px" : "208px",
      }}
    >
      <SidebarNav
        compact={sidebarCompact}
        onToggleCompact={() => setSidebarCompact((current) => !current)}
      />
      <div className="main-shell">
        <MobileChrome />
        <main className="content-shell">{children}</main>
        <MobileBottomNav />
      </div>
    </div>
  );
}
