"use client";

import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import { Download } from "lucide-react";
import { ToolPanels } from "@/components/ui/tool-panels";
import { Field, useToolKeyboardActions } from "@/components/tools/shared";
import {
  buildGitignore,
  buildReadme,
  buildStandups,
  computeLimiterResult,
  downloadTextFile,
  explainErrorMessage,
  generateCommitMessages,
  gitignorePresets,
} from "@/lib/tool-utils";

export function CommitGeneratorTool() {
  const [summary, setSummary] = useState("improve the dashboard search and fix card hover states");
  const [messages, setMessages] = useState([]);

  function handleRun() {
    setMessages(generateCommitMessages(summary));
  }

  useToolKeyboardActions({
    getCopyText: () => messages.join("\n"),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={messages.join("\n")}
      input={
        <Field label="What changed?">
          <textarea
            className="textarea-field"
            onChange={(event) => setSummary(event.target.value)}
            value={summary}
          />
        </Field>
      }
      onClear={() => setMessages([])}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {messages.map((message, index) => (
            <div className="result-card" key={`commit-${index}`}>
              <span className="result-card__label">Option {index + 1}</span>
              <div className="mono-output">{message}</div>
            </div>
          ))}
        </div>
      }
      outputReady={Boolean(messages.length)}
      runLabel="Generate commits"
    />
  );
}

export function GitignoreGeneratorTool() {
  const [selected, setSelected] = useState(["Node", "Next", "VSCode"]);
  const [output, setOutput] = useState("");

  function toggleTag(tag) {
    setSelected((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag]
    );
  }

  function handleRun() {
    setOutput(buildGitignore(selected));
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
          <Field label="Pick stacks and environments">
            <div className="checkbox-grid">
              {Object.keys(gitignorePresets).map((tag) => (
                <button
                  className="checkbox-chip"
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  type="button"
                >
                  <input checked={selected.includes(tag)} readOnly type="checkbox" />
                  <span>{tag}</span>
                </button>
              ))}
            </div>
          </Field>
        </div>
      }
      onClear={() => setOutput("")}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {output ? (
            <>
              <button
                className="button button--secondary"
                onClick={() => downloadTextFile(".gitignore", output)}
                type="button"
              >
                <Download />
                <span>Download</span>
              </button>
              <div className="mono-output">{output}</div>
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(output)}
      runLabel="Generate .gitignore"
    />
  );
}

export function ReadmeGeneratorTool() {
  const [values, setValues] = useState({
    name: "DevDen",
    description: "A premium client-side developer utility suite built with Next.js.",
    stack: "Next.js, Tailwind CSS, React, JavaScript",
    features: "Tool dashboard\nResponsive layout\nClient-side utilities",
    installation: "npm install\nnpm run dev",
    usage: "Open the dashboard, choose a tool, and run it in the browser.",
  });
  const [output, setOutput] = useState("");

  function updateField(key, value) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleRun() {
    setOutput(buildReadme(values));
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
          <Field label="Project name">
            <input
              className="text-input"
              onChange={(event) => updateField("name", event.target.value)}
              value={values.name}
            />
          </Field>
          <Field label="Description">
            <textarea
              className="textarea-field"
              onChange={(event) => updateField("description", event.target.value)}
              value={values.description}
            />
          </Field>
          <Field label="Tech stack">
            <input
              className="text-input"
              onChange={(event) => updateField("stack", event.target.value)}
              value={values.stack}
            />
          </Field>
          <Field label="Features">
            <textarea
              className="textarea-field"
              onChange={(event) => updateField("features", event.target.value)}
              value={values.features}
            />
          </Field>
          <Field label="Installation steps">
            <textarea
              className="textarea-field"
              onChange={(event) => updateField("installation", event.target.value)}
              value={values.installation}
            />
          </Field>
        </div>
      }
      onClear={() => setOutput("")}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {output ? (
            <>
              <button
                className="button button--secondary"
                onClick={() => downloadTextFile("README.md", output)}
                type="button"
              >
                <Download />
                <span>Download README</span>
              </button>
              <div className="markdown-preview">
                <Markdown>{output}</Markdown>
              </div>
              <div className="mono-output">{output}</div>
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(output)}
      runLabel="Generate README"
    />
  );
}

export function StandupGeneratorTool() {
  const [values, setValues] = useState({
    did: "Polished the dashboard cards and fixed tool route metadata.",
    next: "Implement the remaining generators and tighten mobile spacing.",
    blockers: "Waiting on an API decision for one external checker.",
  });
  const [output, setOutput] = useState(null);

  function updateField(key, value) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleRun() {
    setOutput(buildStandups(values));
  }

  useToolKeyboardActions({
    getCopyText: () => (output ? output.Slack : ""),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={output ? output.Slack : ""}
      input={
        <div className="field-grid">
          <Field label="What I did">
            <textarea
              className="textarea-field"
              onChange={(event) => updateField("did", event.target.value)}
              value={values.did}
            />
          </Field>
          <Field label="What I'll do">
            <textarea
              className="textarea-field"
              onChange={(event) => updateField("next", event.target.value)}
              value={values.next}
            />
          </Field>
          <Field label="Blockers">
            <textarea
              className="textarea-field"
              onChange={(event) => updateField("blockers", event.target.value)}
              value={values.blockers}
            />
          </Field>
        </div>
      }
      onClear={() => setOutput(null)}
      onRun={handleRun}
      output={
        output ? (
          <div className="field-grid">
            {Object.entries(output).map(([label, content]) => (
              <div className="result-card" key={label}>
                <span className="result-card__label">{label}</span>
                <div className="mono-output">{content}</div>
              </div>
            ))}
          </div>
        ) : null
      }
      outputReady={Boolean(output)}
      runLabel="Generate standup"
    />
  );
}

export function ErrorExplainerTool() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  function handleRun() {
    setResult(explainErrorMessage(input));
  }

  useToolKeyboardActions({
    getCopyText: () =>
      result
        ? `${result.title}\n${result.cause}\n${result.fixes.join("\n")}`
        : "",
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={
        result ? `${result.title}\n${result.cause}\n${result.fixes.join("\n")}` : ""
      }
      input={
        <Field label="Error message or stack trace">
          <textarea
            className="textarea-field"
            onChange={(event) => setInput(event.target.value)}
            placeholder="TypeError: Cannot read properties of undefined..."
            value={input}
          />
        </Field>
      }
      onClear={() => setResult(null)}
      onRun={handleRun}
      output={
        result ? (
          <div className="field-grid">
            <div className="result-card">
              <span className="result-card__label">Meaning</span>
              <strong className="result-card__value">{result.title}</strong>
              <p className="section-copy">{result.cause}</p>
            </div>
            {result.fixes.map((fix, index) => (
              <div className="stat-card" key={`error-fix-${index}`}>
                <span className="stat-card__label">Suggested fix {index + 1}</span>
                <strong className="stat-card__value">{fix}</strong>
              </div>
            ))}
          </div>
        ) : null
      }
      outputReady={Boolean(result)}
      runLabel="Explain error"
    />
  );
}

export function RateLimiterPlaygroundTool() {
  const [requestRate, setRequestRate] = useState(6);
  const [limit, setLimit] = useState(4);
  const [events, setEvents] = useState([]);
  const [state, setState] = useState({
    tokens: 4,
    lastRefill: 0,
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      const now = Date.now();
      const result = computeLimiterResult({
        algorithm: "token-bucket",
        history: events.map((item) => item.time),
        limit,
        now,
        state,
      });

      if (Math.random() <= requestRate / 10) {
        setEvents((current) =>
          [
            {
              id: `${now}-${current.length}`,
              accepted: result.accepted,
              time: now,
            },
            ...current,
          ].slice(0, 30)
        );
      }

      setState(result.state);
    }, 220);

    return () => window.clearInterval(timer);
  }, [events, limit, requestRate, state]);

  const acceptedCount = events.filter((item) => item.accepted).length;
  const blockedCount = events.filter((item) => !item.accepted).length;

  useToolKeyboardActions({
    getCopyText: () =>
      JSON.stringify(
        {
          requestRate,
          limit,
          acceptedCount,
          blockedCount,
        },
        null,
        2
      ),
    onRun: () => {},
  });

  return (
    <ToolPanels
      copyText={JSON.stringify(events, null, 2)}
      input={
        <div className="field-grid">
          <Field label="Incoming request rate">
            <input
              className="range-field"
              max="10"
              min="1"
              onChange={(event) => setRequestRate(Number(event.target.value))}
              type="range"
              value={requestRate}
            />
          </Field>
          <Field label="Bucket limit">
            <input
              className="range-field"
              max="10"
              min="1"
              onChange={(event) => {
                const nextLimit = Number(event.target.value);
                setLimit(nextLimit);
                setState({
                  tokens: nextLimit,
                  lastRefill: Date.now(),
                });
              }}
              type="range"
              value={limit}
            />
          </Field>
        </div>
      }
      onClear={() => setEvents([])}
      onRun={() => {}}
      output={
        <div className="field-grid">
          <div className="stat-grid">
            <div className="stat-card">
              <span className="stat-card__label">Accepted</span>
              <strong className="stat-card__value">{acceptedCount}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Rejected</span>
              <strong className="stat-card__value">{blockedCount}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Tokens left</span>
              <strong className="stat-card__value">{state.tokens.toFixed(1)}</strong>
            </div>
          </div>
          <div className="queue-row">
            {events.map((event) => (
              <div
                className={`queue-pill ${event.accepted ? "queue-pill--accepted" : "queue-pill--blocked"}`}
                key={event.id}
              >
                <span>{event.accepted ? "Accept" : "Reject"}</span>
              </div>
            ))}
          </div>
        </div>
      }
      outputReady={Boolean(events.length)}
      runLabel="Live simulation"
    />
  );
}
