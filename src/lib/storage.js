"use client";

const RECENT_TOOLS_KEY = "devden:recent-tools";
const TOOL_USAGE_KEY = "devden:tool-usage";
const UUID_HISTORY_KEY = "devden:uuid-history";

function readJson(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getRecentTools() {
  return readJson(RECENT_TOOLS_KEY, []);
}

export function getUsageCounts() {
  return readJson(TOOL_USAGE_KEY, {});
}

export function registerToolVisit(slug) {
  const recentTools = getRecentTools();
  const usageCounts = getUsageCounts();
  const updatedRecents = [slug, ...recentTools.filter((item) => item !== slug)].slice(0, 6);

  writeJson(RECENT_TOOLS_KEY, updatedRecents);
  writeJson(TOOL_USAGE_KEY, {
    ...usageCounts,
    [slug]: (usageCounts[slug] ?? 0) + 1,
  });
}

export function getUuidHistory() {
  return readJson(UUID_HISTORY_KEY, []);
}

export function storeUuidHistory(items) {
  writeJson(UUID_HISTORY_KEY, items.slice(0, 20));
}
