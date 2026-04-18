"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { ToolPanels } from "@/components/ui/tool-panels";
import { Field, useToolKeyboardActions } from "@/components/tools/shared";
import {
  computeLimiterResult,
  explainCorsIssue,
  generateMetaTags,
  httpStatusCatalog,
} from "@/lib/tool-utils";

export function RateLimiterVisualizerTool() {
  const [algorithm, setAlgorithm] = useState("token-bucket");
  const [limit, setLimit] = useState(5);
  const [events, setEvents] = useState([]);
  const [tokenState, setTokenState] = useState({
    tokens: 5,
    lastRefill: 0,
  });
  const [autoFire, setAutoFire] = useState(false);

  function sendRequest() {
    const now = Date.now();
    const history = events.map((item) => item.time);
    const result = computeLimiterResult({
      algorithm,
      history,
      limit,
      now,
      state: tokenState,
    });

    setEvents((current) =>
      [
        {
          id: `${now}-${current.length}`,
          accepted: result.accepted,
          time: now,
        },
        ...current,
      ].slice(0, 24)
    );
    setTokenState(result.state);
  }

  const handleAutoSend = useEffectEvent(() => {
    sendRequest();
  });

  useEffect(() => {
    if (!autoFire) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      handleAutoSend();
    }, 180);
    return () => window.clearInterval(timer);
  }, [autoFire]);

  useToolKeyboardActions({
    getCopyText: () =>
      JSON.stringify(
        {
          algorithm,
          limit,
          accepted: events.filter((item) => item.accepted).length,
          blocked: events.filter((item) => !item.accepted).length,
        },
        null,
        2
      ),
    onRun: sendRequest,
  });

  return (
    <ToolPanels
      copyText={JSON.stringify(events, null, 2)}
      input={
        <div className="field-grid">
          <Field label="Algorithm">
            <select
              className="select-field"
              onChange={(event) => setAlgorithm(event.target.value)}
              value={algorithm}
            >
              <option value="token-bucket">Token bucket</option>
              <option value="sliding-window">Sliding window</option>
              <option value="fixed-window">Fixed window</option>
            </select>
          </Field>
          <Field label="Requests per second limit">
            <input
              className="range-field"
              max="12"
              min="1"
              onChange={(event) => {
                const nextLimit = Number(event.target.value);
                setLimit(nextLimit);
                setTokenState({
                  tokens: nextLimit,
                  lastRefill: Date.now(),
                });
              }}
              type="range"
              value={limit}
            />
          </Field>
          <span className="pill">{limit} RPS</span>
          <div className="button-row">
            <button className="button button--secondary" onClick={sendRequest} type="button">
              <Send />
              <span>Send request</span>
            </button>
            <button
              className={`button ${autoFire ? "button--primary" : "button--secondary"}`}
              onClick={() => setAutoFire((current) => !current)}
              type="button"
            >
              <Sparkles />
              <span>{autoFire ? "Stop auto-fire" : "Auto-fire"}</span>
            </button>
          </div>
        </div>
      }
      onClear={() => setEvents([])}
      onRun={sendRequest}
      output={
        <div className="field-grid">
          <div className="stat-grid">
            <div className="stat-card">
              <span className="stat-card__label">Accepted</span>
              <strong className="stat-card__value">
                {events.filter((item) => item.accepted).length}
              </strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Blocked</span>
              <strong className="stat-card__value">
                {events.filter((item) => !item.accepted).length}
              </strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Bucket tokens</span>
              <strong className="stat-card__value">
                {algorithm === "token-bucket"
                  ? tokenState.tokens.toFixed(1)
                  : "n/a"}
              </strong>
            </div>
          </div>

          <div className="queue-visual">
            <div className="queue-row">
              {events.map((event) => (
                <div
                  className={`queue-pill ${event.accepted ? "queue-pill--accepted" : "queue-pill--blocked"}`}
                  key={event.id}
                >
                  <span>{event.accepted ? "Pass" : "Block"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
      outputReady={Boolean(events.length)}
      runLabel="Send request"
    />
  );
}

export function HttpStatusExplorerTool() {
  const [query, setQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState(httpStatusCatalog[0].code);
  const filtered = httpStatusCatalog.filter((item) => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return true;
    return (
      String(item.code).includes(normalizedQuery) ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.meaning.toLowerCase().includes(normalizedQuery)
    );
  });
  const selected =
    httpStatusCatalog.find((item) => item.code === selectedCode) ?? filtered[0];

  function handleRun() {
    if (filtered[0]) {
      setSelectedCode(filtered[0].code);
    }
  }

  useToolKeyboardActions({
    getCopyText: () =>
      selected
        ? `${selected.code} ${selected.title}\n${selected.meaning}\n${selected.usage}`
        : "",
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={
        selected
          ? `${selected.code} ${selected.title}\n${selected.meaning}\n${selected.usage}`
          : ""
      }
      input={
        <Field label="Search by code or meaning">
          <input
            className="text-input"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try 404, auth, timeout, validation..."
            value={query}
          />
        </Field>
      }
      onClear={() => setQuery("")}
      onRun={handleRun}
      output={
        <div className="field-grid">
          <div className="card-grid">
            {filtered.map((item) => (
              <button
                className={`segment-card ${selected?.code === item.code ? "segmented-control__button--active" : ""}`}
                key={item.code}
                onClick={() => setSelectedCode(item.code)}
                type="button"
              >
                <strong>{item.code}</strong>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
          {selected ? (
            <div className="result-card">
              <span className="result-card__label">
                {selected.range} • {selected.code} {selected.title}
              </span>
              <strong className="result-card__value">{selected.meaning}</strong>
              <p className="section-copy">{selected.usage}</p>
              <p className="section-copy">{selected.fun}</p>
            </div>
          ) : null}
        </div>
      }
      outputReady={Boolean(filtered.length)}
      runLabel="Pick first match"
    />
  );
}

export function CorsExplainerTool() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  function handleRun() {
    setResult(explainCorsIssue(input));
  }

  useToolKeyboardActions({
    getCopyText: () =>
      result
        ? `${result.title}\n${result.explanation}\n${result.fixes.join("\n")}`
        : "",
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={
        result ? `${result.title}\n${result.explanation}\n${result.fixes.join("\n")}` : ""
      }
      input={
        <Field label="Paste the browser error">
          <textarea
            className="textarea-field"
            onChange={(event) => setInput(event.target.value)}
            placeholder="Access to fetch at 'https://api.example.com' from origin..."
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
              <span className="result-card__label">What happened</span>
              <strong className="result-card__value">{result.title}</strong>
              <p className="section-copy">{result.explanation}</p>
            </div>
            <div className="field-grid">
              {result.fixes.map((fix, index) => (
                <div className="stat-card" key={`cors-fix-${index}`}>
                  <span className="stat-card__label">Fix {index + 1}</span>
                  <strong className="stat-card__value">{fix}</strong>
                </div>
              ))}
            </div>
          </div>
        ) : null
      }
      outputReady={Boolean(result)}
      runLabel="Explain CORS"
    />
  );
}

export function MetaTagGeneratorTool() {
  const [values, setValues] = useState({
    title: "DevDen",
    description: "A polished client-side toolkit for developers.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    url: "https://devden.tools",
  });
  const [output, setOutput] = useState("");

  function updateField(key, value) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleRun() {
    setOutput(generateMetaTags(values));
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
          <Field label="Title">
            <input
              className="text-input"
              onChange={(event) => updateField("title", event.target.value)}
              value={values.title}
            />
          </Field>
          <Field label="Description">
            <textarea
              className="textarea-field"
              onChange={(event) => updateField("description", event.target.value)}
              value={values.description}
            />
          </Field>
          <div className="field-grid--two">
            <Field label="Image URL">
              <input
                className="text-input"
                onChange={(event) => updateField("image", event.target.value)}
                value={values.image}
              />
            </Field>
            <Field label="Page URL">
              <input
                className="text-input"
                onChange={(event) => updateField("url", event.target.value)}
                value={values.url}
              />
            </Field>
          </div>
        </div>
      }
      onClear={() => setOutput("")}
      onRun={handleRun}
      output={
        <div className="field-grid">
          <div className="split-grid">
            <div className="preview-card">
              <span className="result-card__label">Google preview</span>
              <div className="preview-surface">
                <strong>{values.title}</strong>
                <span className="json-key">{values.url}</span>
                <p className="section-copy">{values.description}</p>
              </div>
            </div>
            <div className="preview-card">
              <span className="result-card__label">Twitter / Open Graph</span>
              <div className="preview-surface">
                <div
                  className="swatch"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.24), rgba(0, 0, 0, 0.24)), url(${values.image})`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                />
                <strong>{values.title}</strong>
                <p className="section-copy">{values.description}</p>
              </div>
            </div>
          </div>
          {output ? <div className="mono-output">{output}</div> : null}
        </div>
      }
      outputReady={Boolean(output)}
      runLabel="Generate tags"
    />
  );
}
