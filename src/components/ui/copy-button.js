"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/toast-provider";

export function CopyButton({
  className = "",
  disabled = false,
  label = "Copy output",
  text = "",
}) {
  const [copied, setCopied] = useState(false);
  const { notify } = useToast();

  useEffect(() => {
    if (!copied) {
      return undefined;
    }

    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    if (!text) {
      notify({
        title: "Nothing to copy",
        description: "Run the tool first or add output before copying.",
        tone: "warning",
      });
      return;
    }

    try {
      await window.navigator.clipboard.writeText(text);
      setCopied(true);
      notify({
        title: "Copied to clipboard",
        description: "The output is ready to paste anywhere.",
        tone: "success",
      });
    } catch {
      notify({
        title: "Copy failed",
        description: "Your browser blocked clipboard access for this action.",
        tone: "danger",
      });
    }
  }

  return (
    <button
      className={`button button--secondary button--compact ${className}`.trim()}
      disabled={disabled}
      onClick={handleCopy}
      type="button"
    >
      {copied ? <Check /> : <Copy />}
      <span>{copied ? "Copied!" : label}</span>
    </button>
  );
}
