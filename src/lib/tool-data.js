export const siteConfig = {
  name: "DevDen",
  tagline: "Your everyday dev toolkit",
  subtitle:
    "A polished browser-only workspace for the developer tasks you repeat every day.",
  version: "v1.0.0",
  githubUrl: "https://github.com/",
};

export const categoryTabs = [
  "All",
  "Code",
  "Network",
  "Media",
  "Text",
  "Security",
  "Fun",
];

export const navGroups = [
  {
    id: "dashboard",
    label: "Dashboard",
    links: [{ href: "/", label: "Overview", icon: "LayoutGrid" }],
  },
  {
    id: "code",
    label: "Code Tools",
    links: [
      { href: "/tools/json-formatter-validator", label: "JSON Formatter", icon: "Braces" },
      { href: "/tools/regex-tester", label: "Regex Tester", icon: "ScanSearch" },
      { href: "/tools/base64-encoder-decoder", label: "Base64 Encoder", icon: "Binary" },
      { href: "/tools/jwt-decoder", label: "JWT Decoder", icon: "KeyRound" },
      { href: "/tools/cron-expression-explainer", label: "Cron Explainer", icon: "CalendarClock" },
      { href: "/tools/uuid-generator", label: "UUID Generator", icon: "Fingerprint" },
      { href: "/tools/code-diff-viewer", label: "Code Diff Viewer", icon: "GitCompareArrows" },
      { href: "/tools/curl-to-fetch-converter", label: "cURL Converter", icon: "ArrowLeftRight" },
      { href: "/tools/color-converter", label: "Color Converter", icon: "Palette" },
    ],
  },
  {
    id: "network",
    label: "Network & API",
    links: [
      { href: "/tools/rate-limiter-visualizer", label: "Rate Limiter Visualizer", icon: "GaugeCircle" },
      { href: "/tools/http-status-code-explorer", label: "HTTP Status Explorer", icon: "BadgeInfo" },
      { href: "/tools/cors-error-explainer", label: "CORS Error Explainer", icon: "ShieldAlert" },
      { href: "/tools/meta-tag-generator", label: "Meta Tag Generator", icon: "PanelsTopLeft" },
    ],
  },
  {
    id: "security",
    label: "Security",
    links: [
      { href: "/tools/password-generator", label: "Password Generator", icon: "ShieldCheck" },
      { href: "/tools/hash-generator", label: "Hash Generator", icon: "Hash" },
      { href: "/tools/url-encoder-decoder", label: "URL Encoder", icon: "Link2" },
      { href: "/tools/ssl-certificate-checker", label: "SSL Checker", icon: "LockKeyhole" },
    ],
  },
  {
    id: "text",
    label: "Text Tools",
    links: [
      { href: "/tools/markdown-editor-previewer", label: "Markdown Editor", icon: "NotebookPen" },
      { href: "/tools/text-diff-checker", label: "Text Diff Checker", icon: "FileDiff" },
      { href: "/tools/token-counter", label: "Token Counter", icon: "Coins" },
      { href: "/tools/lorem-ipsum-generator", label: "Lorem Generator", icon: "Type" },
    ],
  },
  {
    id: "fun",
    label: "Workflow & Fun",
    links: [
      { href: "/tools/git-commit-message-generator", label: "Commit Generator", icon: "GitCommitHorizontal" },
      { href: "/tools/gitignore-generator", label: ".gitignore Generator", icon: "FileCode2" },
      { href: "/tools/readme-generator", label: "README Generator", icon: "BookMarked" },
      { href: "/tools/standup-generator", label: "Standup Generator", icon: "MessagesSquare" },
      { href: "/tools/error-message-explainer", label: "Error Explainer", icon: "Bug" },
      { href: "/tools/rate-limiter-playground", label: "Rate Limiter Playground", icon: "PlayCircle" },
    ],
  },
];

export const mobileCategoryNav = [
  { label: "Code", icon: "Braces", href: "/?category=Code" },
  { label: "Network", icon: "Globe2", href: "/?category=Network" },
  { label: "Text", icon: "FileText", href: "/?category=Text" },
  { label: "Security", icon: "Shield", href: "/?category=Security" },
  { label: "Fun", icon: "Sparkles", href: "/?category=Fun" },
];

export const toolRegistry = [
  {
    slug: "json-formatter-validator",
    name: "JSON Formatter & Validator",
    shortName: "JSON Formatter",
    description:
      "Format, validate, inspect, and download JSON with raw and tree views.",
    group: "Code",
    category: "Code",
    icon: "Braces",
    accent: "primary",
    tags: ["json", "formatter", "validator", "tree", "beautify"],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    shortName: "Regex Tester",
    description:
      "Run patterns against sample text, inspect groups, and visualize every match.",
    group: "Code",
    category: "Code",
    icon: "ScanSearch",
    accent: "secondary",
    tags: ["regex", "pattern", "flags", "matches"],
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder/Decoder",
    shortName: "Base64",
    description:
      "Encode or decode text and files with one-click copy support.",
    group: "Code",
    category: "Media",
    icon: "Binary",
    accent: "primary",
    tags: ["base64", "encode", "decode", "binary", "file"],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    shortName: "JWT Decoder",
    description:
      "Inspect token header and payload, watch expiry countdowns, and spot expired tokens fast.",
    group: "Code",
    category: "Security",
    icon: "KeyRound",
    accent: "danger",
    tags: ["jwt", "auth", "token", "claims", "expiry"],
  },
  {
    slug: "cron-expression-explainer",
    name: "Cron Expression Explainer",
    shortName: "Cron Explainer",
    description:
      "Translate cron syntax into plain English, preview upcoming runs, and scan the schedule visually.",
    group: "Code",
    category: "Code",
    icon: "CalendarClock",
    accent: "warning",
    tags: ["cron", "schedule", "runs", "calendar"],
  },
  {
    slug: "color-converter",
    name: "Color Converter",
    shortName: "Color Converter",
    description:
      "Convert colors between HEX, RGB, HSL, and Tailwind-friendly utility strings.",
    group: "Code",
    category: "Media",
    icon: "Palette",
    accent: "secondary",
    tags: ["color", "hex", "rgb", "hsl", "tailwind"],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    shortName: "UUID Generator",
    description:
      "Generate UUID v4 values in bulk with history and one-click copy.",
    group: "Code",
    category: "Code",
    icon: "Fingerprint",
    accent: "primary",
    tags: ["uuid", "guid", "random", "bulk"],
  },
  {
    slug: "code-diff-viewer",
    name: "Code Diff Viewer",
    shortName: "Code Diff",
    description:
      "Compare two code blocks side by side and highlight added, removed, and changed lines.",
    group: "Code",
    category: "Code",
    icon: "GitCompareArrows",
    accent: "warning",
    tags: ["diff", "compare", "code", "patch"],
  },
  {
    slug: "curl-to-fetch-converter",
    name: "cURL to Fetch Converter",
    shortName: "cURL Converter",
    description:
      "Turn cURL snippets into readable fetch() and axios examples.",
    group: "Code",
    category: "Code",
    icon: "ArrowLeftRight",
    accent: "primary",
    tags: ["curl", "fetch", "axios", "http"],
  },
  {
    slug: "rate-limiter-visualizer",
    name: "Rate Limiter Visualizer",
    shortName: "Rate Limiter",
    description:
      "Watch token bucket, sliding window, and fixed window rules accept or reject requests in real time.",
    group: "Network",
    category: "Network",
    icon: "GaugeCircle",
    accent: "secondary",
    tags: ["rate limit", "bucket", "window", "visualizer"],
  },
  {
    slug: "http-status-code-explorer",
    name: "HTTP Status Code Explorer",
    shortName: "Status Explorer",
    description:
      "Search status codes by number or phrase and get practical explanations plus memes.",
    group: "Network",
    category: "Network",
    icon: "BadgeInfo",
    accent: "primary",
    tags: ["http", "status", "api", "response"],
  },
  {
    slug: "cors-error-explainer",
    name: "CORS Error Explainer",
    shortName: "CORS Explainer",
    description:
      "Paste a browser error and get a plain-English cause with focused fixes.",
    group: "Network",
    category: "Network",
    icon: "ShieldAlert",
    accent: "danger",
    tags: ["cors", "headers", "browser", "api"],
  },
  {
    slug: "meta-tag-generator",
    name: "Meta Tag Generator",
    shortName: "Meta Tags",
    description:
      "Build SEO and social tags with live Google, Twitter, and Open Graph previews.",
    group: "Network",
    category: "Media",
    icon: "PanelsTopLeft",
    accent: "secondary",
    tags: ["meta", "og", "seo", "twitter", "facebook"],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    shortName: "Password Generator",
    description:
      "Generate strong passwords with character controls, strength scoring, and batch output.",
    group: "Security",
    category: "Security",
    icon: "ShieldCheck",
    accent: "secondary",
    tags: ["password", "security", "strength", "generator"],
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    shortName: "Hash Generator",
    description:
      "Hash input text instantly with MD5, SHA1, SHA256, SHA512, and optional HMAC.",
    group: "Security",
    category: "Security",
    icon: "Hash",
    accent: "primary",
    tags: ["hash", "sha256", "md5", "hmac"],
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder/Decoder",
    shortName: "URL Encoder",
    description:
      "Encode or decode full URLs and query strings with an easy before-and-after diff.",
    group: "Security",
    category: "Security",
    icon: "Link2",
    accent: "warning",
    tags: ["url", "encode", "decode", "query"],
  },
  {
    slug: "ssl-certificate-checker",
    name: "SSL Certificate Checker",
    shortName: "SSL Checker",
    description:
      "Look up public SSL certificate details like issuer, expiration date, and remaining days.",
    group: "Security",
    category: "Security",
    icon: "LockKeyhole",
    accent: "secondary",
    tags: ["ssl", "tls", "certificate", "expiry"],
  },
  {
    slug: "markdown-editor-previewer",
    name: "Markdown Editor & Previewer",
    shortName: "Markdown Editor",
    description:
      "Write markdown, preview it live, use a shortcut toolbar, and export HTML.",
    group: "Text",
    category: "Text",
    icon: "NotebookPen",
    accent: "primary",
    tags: ["markdown", "preview", "html", "editor"],
  },
  {
    slug: "text-diff-checker",
    name: "Text Diff Checker",
    shortName: "Text Diff",
    description:
      "Compare plain text at both word and character level with useful change stats.",
    group: "Text",
    category: "Text",
    icon: "FileDiff",
    accent: "warning",
    tags: ["text", "diff", "compare", "words"],
  },
  {
    slug: "token-counter",
    name: "Token Counter",
    shortName: "Token Counter",
    description:
      "Estimate words, characters, token counts, and rough API cost at current public rates.",
    group: "Text",
    category: "Text",
    icon: "Coins",
    accent: "secondary",
    tags: ["tokens", "pricing", "gpt", "words"],
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    shortName: "Lorem Generator",
    description:
      "Generate placeholder content in classic, startup, code-themed, or dark-humor styles.",
    group: "Text",
    category: "Text",
    icon: "Type",
    accent: "primary",
    tags: ["lorem", "placeholder", "copy", "text"],
  },
  {
    slug: "git-commit-message-generator",
    name: "Git Commit Message Generator",
    shortName: "Commit Generator",
    description:
      "Describe your changes and get three conventional commit suggestions.",
    group: "Fun",
    category: "Fun",
    icon: "GitCommitHorizontal",
    accent: "secondary",
    tags: ["git", "commit", "conventional commits"],
  },
  {
    slug: "gitignore-generator",
    name: ".gitignore Generator",
    shortName: ".gitignore Generator",
    description:
      "Combine common language and framework templates into one clean .gitignore file.",
    group: "Fun",
    category: "Fun",
    icon: "FileCode2",
    accent: "primary",
    tags: ["gitignore", "node", "python", "react"],
  },
  {
    slug: "readme-generator",
    name: "README Generator",
    shortName: "README Generator",
    description:
      "Create a polished project README with preview, copy, and download support.",
    group: "Fun",
    category: "Fun",
    icon: "BookMarked",
    accent: "secondary",
    tags: ["readme", "documentation", "markdown"],
  },
  {
    slug: "standup-generator",
    name: "Standup Generator",
    shortName: "Standup Generator",
    description:
      "Turn quick progress notes into Slack, email, or bullet-style standup updates.",
    group: "Fun",
    category: "Fun",
    icon: "MessagesSquare",
    accent: "primary",
    tags: ["standup", "status", "team", "update"],
  },
  {
    slug: "error-message-explainer",
    name: "Error Message Explainer",
    shortName: "Error Explainer",
    description:
      "Decode common stack traces and framework errors into clear causes and likely fixes.",
    group: "Fun",
    category: "Fun",
    icon: "Bug",
    accent: "danger",
    tags: ["error", "stack trace", "debugging"],
  },
  {
    slug: "rate-limiter-playground",
    name: "Rate Limiter Playground",
    shortName: "Limiter Playground",
    description:
      "Adjust request rate and bucket size live to explore how throttling behaves over time.",
    group: "Fun",
    category: "Fun",
    icon: "PlayCircle",
    accent: "warning",
    tags: ["rate limit", "simulation", "playground"],
  },
].map((tool) => ({
  ...tool,
  href: `/tools/${tool.slug}`,
  searchIndex: [
    tool.name,
    tool.shortName,
    tool.description,
    tool.group,
    tool.category,
    ...(tool.tags || []),
  ]
    .join(" ")
    .toLowerCase(),
}));

export const toolLookup = Object.fromEntries(
  toolRegistry.map((tool) => [tool.slug, tool])
);

export function getToolBySlug(slug) {
  return toolLookup[slug] ?? null;
}
