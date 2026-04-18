"use client";

import { Play, Trash2, WandSparkles } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";

export function ToolPanels({
  copyText = "",
  input,
  inputTitle = "Input",
  isBusy = false,
  onClear,
  onRun,
  output,
  outputReady = false,
  outputTitle = "Output",
  runLabel = "Run tool",
}) {
  return (
    <section className="tool-layout">
      <article className="panel-card panel-card--interactive">
        <div className="panel-card__header">
          <div>
            <p className="panel-card__eyebrow">Input</p>
            <h2 className="panel-card__title">{inputTitle}</h2>
          </div>
          <span className="panel-card__glyph">
            <WandSparkles />
          </span>
        </div>
        <div className="panel-card__content">{input}</div>
        <div className="panel-card__footer">
          <div className="panel-card__footer-actions">
            <button
              className="button button--primary"
              disabled={!onRun || isBusy}
              onClick={onRun}
              type="button"
            >
              <Play />
              <span>{isBusy ? "Working..." : runLabel}</span>
            </button>
          </div>
        </div>
      </article>

      <article className="panel-card panel-card--interactive">
        <div className="panel-card__header panel-card__header--split">
          <div>
            <p className="panel-card__eyebrow">Output</p>
            <h2 className="panel-card__title">{outputTitle}</h2>
          </div>
          <div className="panel-actions">
            <CopyButton label="Copy output" text={copyText} />
            <button
              className="button button--secondary button--compact"
              disabled={!onClear}
              onClick={onClear}
              type="button"
            >
              <Trash2 />
              <span>Clear</span>
            </button>
          </div>
        </div>
        <div className="panel-card__content">
          {outputReady ? (
            output
          ) : (
            <div className="empty-state">
              <span className="empty-state__icon">{"</>"}</span>
              <p>Output will appear here...</p>
            </div>
          )}
        </div>
      </article>
    </section>
  );
}
