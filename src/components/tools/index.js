"use client";

import {
  Base64Tool,
  CodeDiffTool,
  ColorConverterTool,
  CronExplainerTool,
  CurlConverterTool,
  JsonFormatterTool,
  JwtDecoderTool,
  RegexTesterTool,
  UuidGeneratorTool,
} from "@/components/tools/code-tools";
import {
  CommitGeneratorTool,
  ErrorExplainerTool,
  GitignoreGeneratorTool,
  RateLimiterPlaygroundTool,
  ReadmeGeneratorTool,
  StandupGeneratorTool,
} from "@/components/tools/fun-tools";
import {
  CorsExplainerTool,
  HttpStatusExplorerTool,
  MetaTagGeneratorTool,
  RateLimiterVisualizerTool,
} from "@/components/tools/network-tools";
import {
  HashGeneratorTool,
  PasswordGeneratorTool,
  SslCheckerTool,
  UrlEncoderTool,
} from "@/components/tools/security-tools";
import {
  LoremGeneratorTool,
  MarkdownEditorTool,
  TextDiffCheckerTool,
  TokenCounterTool,
} from "@/components/tools/text-tools";

const toolComponentMap = {
  "base64-encoder-decoder": Base64Tool,
  "code-diff-viewer": CodeDiffTool,
  "color-converter": ColorConverterTool,
  "cors-error-explainer": CorsExplainerTool,
  "cron-expression-explainer": CronExplainerTool,
  "curl-to-fetch-converter": CurlConverterTool,
  "error-message-explainer": ErrorExplainerTool,
  "git-commit-message-generator": CommitGeneratorTool,
  "gitignore-generator": GitignoreGeneratorTool,
  "hash-generator": HashGeneratorTool,
  "http-status-code-explorer": HttpStatusExplorerTool,
  "json-formatter-validator": JsonFormatterTool,
  "jwt-decoder": JwtDecoderTool,
  "lorem-ipsum-generator": LoremGeneratorTool,
  "markdown-editor-previewer": MarkdownEditorTool,
  "meta-tag-generator": MetaTagGeneratorTool,
  "password-generator": PasswordGeneratorTool,
  "rate-limiter-playground": RateLimiterPlaygroundTool,
  "rate-limiter-visualizer": RateLimiterVisualizerTool,
  "readme-generator": ReadmeGeneratorTool,
  "regex-tester": RegexTesterTool,
  "ssl-certificate-checker": SslCheckerTool,
  "standup-generator": StandupGeneratorTool,
  "text-diff-checker": TextDiffCheckerTool,
  "token-counter": TokenCounterTool,
  "url-encoder-decoder": UrlEncoderTool,
  "uuid-generator": UuidGeneratorTool,
};

export function ToolRenderer({ tool }) {
  const Component = toolComponentMap[tool.slug];

  if (!Component) {
    return null;
  }

  return <Component tool={tool} />;
}
