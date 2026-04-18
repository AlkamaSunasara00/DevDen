"use client";

import { useRef, useState } from "react";
import Markdown from "react-markdown";
import { Download } from "lucide-react";
import { ToolPanels } from "@/components/ui/tool-panels";
import { DiffTokenView, Field, useToolKeyboardActions } from "@/components/tools/shared";
import {
  CURRENT_OPENAI_PRICING,
  countTextMetrics,
  downloadTextFile,
  generateLorem,
  getCharacterDiff,
  getWordDiff,
} from "@/lib/tool-utils";

export function MarkdownEditorTool() {
  const [markdown, setMarkdown] = useState(`# DevDen\n\nWrite markdown here and watch the preview update live.`);
  const previewRef = useRef(null);
  const metrics = countTextMetrics(markdown);

  function insertSnippet(snippet) {
    setMarkdown((current) => `${current}\n${snippet}`);
  }

  function handleRun() {
    setMarkdown((current) => current);
  }

  useToolKeyboardActions({
    getCopyText: () => previewRef.current?.innerHTML ?? "",
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={markdown}
      input={
        <div className="field-grid">
          <div className="toolbar">
            {[
              ["Heading", "## Section title"],
              ["List", "- First item\n- Second item"],
              ["Code", "```js\nconsole.log('DevDen');\n```"],
              ["Quote", "> Tools should reduce friction."],
            ].map(([label, snippet]) => (
              <button
                className="button button--secondary"
                key={label}
                onClick={() => insertSnippet(snippet)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
          <Field label="Markdown editor">
            <textarea
              className="textarea-field"
              onChange={(event) => setMarkdown(event.target.value)}
              value={markdown}
            />
          </Field>
        </div>
      }
      onClear={() => setMarkdown("")}
      onRun={handleRun}
      output={
        <div className="field-grid">
          <div className="stat-grid">
            <div className="stat-card">
              <span className="stat-card__label">Words</span>
              <strong className="stat-card__value">{metrics.words}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Characters</span>
              <strong className="stat-card__value">{metrics.characters}</strong>
            </div>
            <button
              className="button button--secondary"
              onClick={() =>
                downloadTextFile("markdown-preview.html", previewRef.current?.innerHTML ?? "")
              }
              type="button"
            >
              <Download />
              <span>Download HTML</span>
            </button>
          </div>
          <div className="markdown-preview" ref={previewRef}>
            <Markdown>{markdown}</Markdown>
          </div>
        </div>
      }
      outputReady={Boolean(markdown)}
      runLabel="Refresh preview"
    />
  );
}

export function TextDiffCheckerTool() {
  const [before, setBefore] = useState("DevDen helps format code.");
  const [after, setAfter] = useState("DevDen helps format code faster.");
  const [wordDiff, setWordDiff] = useState([]);
  const [charDiff, setCharDiff] = useState([]);

  function handleRun() {
    setWordDiff(getWordDiff(before, after));
    setCharDiff(getCharacterDiff(before, after));
  }

  useToolKeyboardActions({
    getCopyText: () => `${before}\n\n---\n\n${after}`,
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={`${before}\n\n---\n\n${after}`}
      input={
        <div className="code-grid-two">
          <Field label="Original text">
            <textarea
              className="textarea-field"
              onChange={(event) => setBefore(event.target.value)}
              value={before}
            />
          </Field>
          <Field label="Updated text">
            <textarea
              className="textarea-field"
              onChange={(event) => setAfter(event.target.value)}
              value={after}
            />
          </Field>
        </div>
      }
      onClear={() => {
        setWordDiff([]);
        setCharDiff([]);
      }}
      onRun={handleRun}
      output={
        <div className="field-grid">
          <div className="result-card">
            <span className="result-card__label">Word diff</span>
            <DiffTokenView parts={wordDiff} />
          </div>
          <div className="result-card">
            <span className="result-card__label">Character diff</span>
            <DiffTokenView parts={charDiff} />
          </div>
        </div>
      }
      outputReady={Boolean(wordDiff.length || charDiff.length)}
      runLabel="Compare text"
    />
  );
}

export function TokenCounterTool() {
  const [text, setText] = useState("Paste any prompt, article, or draft here.");
  const [metrics, setMetrics] = useState(() => countTextMetrics(text));

  function handleRun() {
    setMetrics(countTextMetrics(text));
  }

  useToolKeyboardActions({
    getCopyText: () =>
      JSON.stringify(
        {
          words: metrics.words,
          characters: metrics.characters,
          gpt3Estimate: metrics.gpt3Estimate,
          gpt4Estimate: metrics.gpt4Estimate,
          currentCost: metrics.currentCost,
        },
        null,
        2
      ),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={JSON.stringify(metrics, null, 2)}
      input={
        <Field label="Input text">
          <textarea
            className="textarea-field"
            onChange={(event) => setText(event.target.value)}
            value={text}
          />
        </Field>
      }
      onClear={() => setMetrics(countTextMetrics(""))}
      onRun={handleRun}
      output={
        <div className="field-grid">
          <div className="stat-grid">
            <div className="stat-card">
              <span className="stat-card__label">Words</span>
              <strong className="stat-card__value">{metrics.words}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Characters</span>
              <strong className="stat-card__value">{metrics.characters}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">GPT-3 style estimate</span>
              <strong className="stat-card__value">{metrics.gpt3Estimate}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">GPT-4 style estimate</span>
              <strong className="stat-card__value">{metrics.gpt4Estimate}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">
                Current input cost ({CURRENT_OPENAI_PRICING.label})
              </span>
              <strong className="stat-card__value">
                ${metrics.currentCost.toFixed(6)}
              </strong>
            </div>
          </div>
          <p className="section-copy">{CURRENT_OPENAI_PRICING.source}</p>
        </div>
      }
      outputReady={Boolean(metrics)}
      runLabel="Count tokens"
    />
  );
}

export function LoremGeneratorTool() {
  const [theme, setTheme] = useState("Classic");
  const [mode, setMode] = useState("paragraphs");
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");

  function handleRun() {
    setOutput(generateLorem(theme, mode, count));
  }

  useToolKeyboardActions({
    getCopyText: () => output,
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={output}
      input={
        <div className="field-grid">
          <div className="field-grid--two">
            <Field label="Theme">
              <select
                className="select-field"
                onChange={(event) => setTheme(event.target.value)}
                value={theme}
              >
                <option>Classic</option>
                <option>Code-themed</option>
                <option>Startup BS</option>
                <option>Dark Humor Dev</option>
              </select>
            </Field>
            <Field label="Output mode">
              <select
                className="select-field"
                onChange={(event) => setMode(event.target.value)}
                value={mode}
              >
                <option value="paragraphs">Paragraphs</option>
                <option value="words">Words</option>
              </select>
            </Field>
          </div>
          <Field label="Amount">
            <input
              className="range-field"
              max="10"
              min="1"
              onChange={(event) => setCount(Number(event.target.value))}
              type="range"
              value={count}
            />
          </Field>
          <span className="pill">{count}</span>
        </div>
      }
      onClear={() => setOutput("")}
      onRun={handleRun}
      output={<div className="mono-output">{output}</div>}
      outputReady={Boolean(output)}
      runLabel="Generate placeholder text"
    />
  );
}
