"use client";

import { useEffect, useEffectEvent } from "react";
import { useToast } from "@/components/ui/toast-provider";

export function Field({ children, hint, label }) {
  return (
    <label className="field-grid">
      <span className="panel-card__eyebrow">{label}</span>
      {children}
      {hint ? <small className="section-copy">{hint}</small> : null}
    </label>
  );
}

export function JsonTreeView({ data }) {
  if (Array.isArray(data)) {
    return (
      <div className="json-tree__node">
        <span className="json-value">[{data.length} items]</span>
        <div className="json-tree__children">
          {data.map((item, index) => (
            <div className="json-tree__node" key={`json-array-${index}`}>
              <span className="json-key">{index}</span>
              <JsonTreeView data={item} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data && typeof data === "object") {
    return (
      <div className="json-tree__node">
        <span className="json-value">{"{ object }"}</span>
        <div className="json-tree__children">
          {Object.entries(data).map(([key, value]) => (
            <div className="json-tree__node" key={key}>
              <span className="json-key">{key}</span>
              <JsonTreeView data={value} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <span className="json-value">{String(data)}</span>;
}

export function useToolHotkeys({ onCopy, onRun }) {
  const handleRun = useEffectEvent(() => {
    onRun?.();
  });

  const handleCopy = useEffectEvent(() => {
    onCopy?.();
  });

  useEffect(() => {
    function onKeyDown(event) {
      if (event.ctrlKey && event.key === "Enter") {
        event.preventDefault();
        handleRun();
      }

      if (
        event.ctrlKey &&
        event.shiftKey &&
        event.key.toLowerCase() === "c"
      ) {
        event.preventDefault();
        handleCopy();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}

export function useToolKeyboardActions({ getCopyText, onRun }) {
  const { notify } = useToast();

  useToolHotkeys({
    onRun,
    onCopy: async () => {
      const text = typeof getCopyText === "function" ? getCopyText() : "";

      if (!text) {
        notify({
          title: "Nothing to copy",
          description: "Run the tool first so there is output to copy.",
          tone: "warning",
        });
        return;
      }

      try {
        await window.navigator.clipboard.writeText(text);
        notify({
          title: "Copied from shortcut",
          description: "The current output is now on your clipboard.",
          tone: "success",
        });
      } catch {
        notify({
          title: "Shortcut copy failed",
          description: "Clipboard access was blocked for this action.",
          tone: "danger",
        });
      }
    },
  });
}

export function DiffTokenView({ parts }) {
  return (
    <div className="mono-output">
      {parts.map((part, index) => {
        const className = part.added
          ? "pill match-pill--two"
          : part.removed
            ? "pill match-pill--four"
            : "";

        return className ? (
          <span className={className} key={`diff-part-${index}`}>
            {part.value}
          </span>
        ) : (
          <span key={`diff-part-${index}`}>{part.value}</span>
        );
      })}
    </div>
  );
}
