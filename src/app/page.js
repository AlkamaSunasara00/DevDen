import { ViewTransition } from "react";
import { HomeDashboard } from "@/components/home-dashboard";
import { siteConfig, toolRegistry } from "@/lib/tool-data";

export default function Home() {
  return (
    <ViewTransition name="dashboard-main">
      <HomeDashboard site={siteConfig} tools={toolRegistry} />
    </ViewTransition>
  );
}
