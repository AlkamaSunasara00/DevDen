"use client";

import { useEffect, useState } from "react";
import { Download, FileUp } from "lucide-react";
import { CodeEditor } from "@/components/ui/code-editor";
import { ToolPanels } from "@/components/ui/tool-panels";
import {
  Field,
  JsonTreeView,
  useToolKeyboardActions,
} from "@/components/tools/shared";
import { getUuidHistory, storeUuidHistory } from "@/lib/storage";
import {
  convertCurlCommand,
  decodeBase64Text,
  decodeJwtToken,
  encodeBase64Text,
  explainCronExpression,
  formatDateTime,
  formatJsonInput,
  generateUuidBatch,
  getCronRuns,
  getCronScheduleMatrix,
  getJwtStatus,
  getLineDiff,
  parseColorValue,
  downloadTextFile,
} from "@/lib/tool-utils";

const sampleJson = `{
  "name": "DevDen",
  "features": ["JSON", "Regex", "JWT"],
  "clientOnly": true
}`;

export function JsonFormatterTool() {
  const [input, setInput] = useState(sampleJson);
  const [formatted, setFormatted] = useState("");
  const [parsed, setParsed] = useState(null);
  const [view, setView] = useState("raw");
  const [error, setError] = useState("");

  function handleRun() {
    try {
      const nextFormatted = formatJsonInput(input);
      setFormatted(nextFormatted);
      setParsed(JSON.parse(nextFormatted));
      setError("");
    } catch (runError) {
      setError(runError.message);
      setFormatted("");
      setParsed(null);
    }
  }

  function handleClear() {
    setFormatted("");
    setParsed(null);
    setError("");
  }

  useToolKeyboardActions({
    getCopyText: () => formatted,
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={formatted}
      input={
        <div className="field-grid">
          <CodeEditor
            language="json"
            onChange={setInput}
            placeholder='{"hello":"world"}'
            value={input}
          />
        </div>
      }
      onClear={handleClear}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {formatted ? (
            <>
              <div className="segmented-control">
                <button
                  className={`segmented-control__button ${view === "raw" ? "segmented-control__button--active" : ""}`}
                  onClick={() => setView("raw")}
                  type="button"
                >
                  Raw view
                </button>
                <button
                  className={`segmented-control__button ${view === "tree" ? "segmented-control__button--active" : ""}`}
                  onClick={() => setView("tree")}
                  type="button"
                >
                  Tree view
                </button>
                <button
                  className="button button--secondary"
                  onClick={() => downloadTextFile("formatted.json", formatted)}
                  type="button"
                >
                  <Download />
                  <span>Download</span>
                </button>
              </div>

              {view === "raw" ? (
                <CodeEditor editable={false} language="json" value={formatted} />
              ) : (
                <div className="json-tree">
                  <JsonTreeView data={parsed} />
                </div>
              )}
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(formatted || error)}
      runLabel="Format JSON"
    />
  );
}

export function RegexTesterTool() {
  const [pattern, setPattern] = useState("(Dev)(Den)");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState("DevDen powers developer utilities. devden makes repetition easier.");
  const [matches, setMatches] = useState([]);
  const [highlighted, setHighlighted] = useState([]);
  const [error, setError] = useState("");

  function handleRun() {
    try {
      const safeFlags = flags.includes("g") ? flags : `${flags}g`;
      const expression = new RegExp(pattern, safeFlags);
      const nextMatches = Array.from(text.matchAll(expression));
      const segments = [];
      let cursor = 0;

      nextMatches.forEach((match, index) => {
        const start = match.index ?? 0;
        const end = start + match[0].length;

        if (start > cursor) {
          segments.push({
            type: "text",
            value: text.slice(cursor, start),
          });
        }

        segments.push({
          type: "match",
          value: match[0],
          color: index % 4,
        });
        cursor = end;
      });

      if (cursor < text.length) {
        segments.push({
          type: "text",
          value: text.slice(cursor),
        });
      }

      setMatches(nextMatches);
      setHighlighted(segments);
      setError("");
    } catch (runError) {
      setError(runError.message);
      setMatches([]);
      setHighlighted([]);
    }
  }

  function handleClear() {
    setMatches([]);
    setHighlighted([]);
    setError("");
  }

  useToolKeyboardActions({
    getCopyText: () =>
      JSON.stringify(
        matches.map((match) => ({
          value: match[0],
          groups: match.slice(1),
          index: match.index,
        })),
        null,
        2
      ),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={JSON.stringify(matches.map((match) => match[0]), null, 2)}
      input={
        <div className="field-grid">
          <div className="field-grid--two">
            <Field label="Pattern">
              <input
                className="text-input"
                onChange={(event) => setPattern(event.target.value)}
                value={pattern}
              />
            </Field>
            <Field label="Flags">
              <input
                className="text-input"
                onChange={(event) => setFlags(event.target.value)}
                value={flags}
              />
            </Field>
          </div>
          <Field label="Test string">
            <textarea
              className="textarea-field"
              onChange={(event) => setText(event.target.value)}
              value={text}
            />
          </Field>
        </div>
      }
      onClear={handleClear}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          <div className="stat-grid">
            <div className="stat-card">
              <span className="stat-card__label">Matches</span>
              <strong className="stat-card__value">{matches.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Pattern</span>
              <strong className="stat-card__value">{pattern || "None"}</strong>
            </div>
          </div>

          {highlighted.length ? (
            <div className="mono-output">
              {highlighted.map((segment, index) =>
                segment.type === "match" ? (
                  <span
                    className={`pill match-pill--${["one", "two", "three", "four"][segment.color]}`}
                    key={`segment-${index}`}
                  >
                    {segment.value}
                  </span>
                ) : (
                  <span key={`segment-${index}`}>{segment.value}</span>
                )
              )}
            </div>
          ) : null}

          <div className="field-grid">
            {matches.map((match, index) => (
              <div className="result-card" key={`match-${index}`}>
                <span className="result-card__label">Match {index + 1}</span>
                <strong className="result-card__value">{match[0]}</strong>
                <span className="result-card__label">Groups: {match.slice(1).join(" | ") || "None"}</span>
              </div>
            ))}
          </div>
        </div>
      }
      outputReady={Boolean(highlighted.length || error)}
      runLabel="Test regex"
    />
  );
}

export function Base64Tool() {
  const [mode, setMode] = useState("encode");
  const [input, setInput] = useState("DevDen");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function handleRun() {
    try {
      const nextOutput =
        mode === "encode" ? encodeBase64Text(input) : decodeBase64Text(input);
      setOutput(nextOutput);
      setError("");
    } catch (runError) {
      setError(runError.message);
      setOutput("");
    }
  }

  function handleFileUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setInput(String(reader.result ?? ""));
    };
    reader.readAsText(file);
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
          <div className="segmented-control">
            <button
              className={`segmented-control__button ${mode === "encode" ? "segmented-control__button--active" : ""}`}
              onClick={() => setMode("encode")}
              type="button"
            >
              Encode
            </button>
            <button
              className={`segmented-control__button ${mode === "decode" ? "segmented-control__button--active" : ""}`}
              onClick={() => setMode("decode")}
              type="button"
            >
              Decode
            </button>
          </div>
          <Field label="Text or file contents">
            <textarea
              className="textarea-field"
              onChange={(event) => setInput(event.target.value)}
              value={input}
            />
          </Field>
          <label className="button button--secondary">
            <FileUp />
            <span>Load text file</span>
            <input hidden onChange={handleFileUpload} type="file" />
          </label>
        </div>
      }
      onClear={() => setOutput("")}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {output ? <div className="mono-output">{output}</div> : null}
        </div>
      }
      outputReady={Boolean(output || error)}
      runLabel={mode === "encode" ? "Encode Base64" : "Decode Base64"}
    />
  );
}

export function JwtDecoderTool() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleRun() {
    try {
      const decoded = decodeJwtToken(token);
      setResult({
        ...decoded,
        status: getJwtStatus(decoded.payload),
      });
      setError("");
    } catch (runError) {
      setError(runError.message);
      setResult(null);
    }
  }

  useToolKeyboardActions({
    getCopyText: () => (result ? JSON.stringify(result.payload, null, 2) : ""),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={result ? JSON.stringify(result.payload, null, 2) : ""}
      input={
        <Field label="JWT token">
          <textarea
            className="textarea-field"
            onChange={(event) => setToken(event.target.value)}
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            value={token}
          />
        </Field>
      }
      onClear={() => setResult(null)}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {result ? (
            <>
              <div className="pill-row">
                <span className={`status-pill status-pill--${result.status.tone}`}>
                  {result.status.label}
                </span>
                <span className="pill">{result.status.countdown}</span>
                {result.status.expiresAt ? (
                  <span className="pill">{formatDateTime(result.status.expiresAt)}</span>
                ) : null}
              </div>

              <div className="split-grid">
                <div className="result-card">
                  <span className="result-card__label">Header</span>
                  <div className="mono-output">
                    {JSON.stringify(result.header, null, 2)}
                  </div>
                </div>
                <div className="result-card">
                  <span className="result-card__label">Payload</span>
                  <div className="mono-output">
                    {JSON.stringify(result.payload, null, 2)}
                  </div>
                </div>
              </div>

              <div className="result-card">
                <span className="result-card__label">Signature</span>
                <div className="mono-output">{result.signature}</div>
              </div>
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(result || error)}
      runLabel="Decode JWT"
    />
  );
}

export function CronExplainerTool() {
  const [expression, setExpression] = useState("0 9 * * 1");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleRun() {
    try {
      setResult({
        explanation: explainCronExpression(expression),
        runs: getCronRuns(expression),
        matrix: getCronScheduleMatrix(expression),
      });
      setError("");
    } catch (runError) {
      setError(runError.message);
      setResult(null);
    }
  }

  useToolKeyboardActions({
    getCopyText: () => (result ? result.explanation : ""),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={result ? result.explanation : ""}
      input={
        <Field label="Cron expression">
          <input
            className="text-input"
            onChange={(event) => setExpression(event.target.value)}
            value={expression}
          />
        </Field>
      }
      onClear={() => setResult(null)}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {result ? (
            <>
              <div className="stat-card">
                <span className="stat-card__label">Human-readable</span>
                <strong className="stat-card__value">{result.explanation}</strong>
              </div>

              <div className="stat-grid">
                {result.runs.map((run, index) => (
                  <div className="stat-card" key={`cron-run-${index}`}>
                    <span className="stat-card__label">Run {index + 1}</span>
                    <strong className="stat-card__value">{formatDateTime(run)}</strong>
                  </div>
                ))}
              </div>

              <div className="table-shell">
                <table>
                  <thead>
                    <tr>
                      <th>Day / Hour</th>
                      {Array.from({ length: 24 }, (_, hour) => (
                        <th key={`hour-${hour}`}>{hour}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                      (day, dayIndex) => (
                        <tr key={day}>
                          <th>{day}</th>
                          {result.matrix[dayIndex].map((active, hourIndex) => (
                            <td key={`${day}-${hourIndex}`}>{active ? "•" : ""}</td>
                          ))}
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(result || error)}
      runLabel="Explain cron"
    />
  );
}

export function ColorConverterTool() {
  const [input, setInput] = useState("#6c63ff");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleRun() {
    try {
      setResult(parseColorValue(input));
      setError("");
    } catch (runError) {
      setError(runError.message);
      setResult(null);
    }
  }

  useToolKeyboardActions({
    getCopyText: () =>
      result
        ? [result.hex, result.rgb, result.hsl, result.tailwind].join("\n")
        : "",
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={
        result ? [result.hex, result.rgb, result.hsl, result.tailwind].join("\n") : ""
      }
      input={
        <Field label="Color value">
          <input
            className="text-input"
            onChange={(event) => setInput(event.target.value)}
            value={input}
          />
        </Field>
      }
      onClear={() => setResult(null)}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {result ? (
            <>
              <div className="swatch" style={{ background: result.swatch }} />
              <div className="stat-grid">
                {Object.entries(result)
                  .filter(([key]) => key !== "swatch")
                  .map(([key, value]) => (
                    <div className="stat-card" key={key}>
                      <span className="stat-card__label">{key.toUpperCase()}</span>
                      <strong className="stat-card__value">{value}</strong>
                    </div>
                  ))}
              </div>
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(result || error)}
      runLabel="Convert color"
    />
  );
}

export function UuidGeneratorTool() {
  const [count, setCount] = useState(5);
  const [items, setItems] = useState([]);
  const [history, setHistory] = useState(() => getUuidHistory());

  function handleRun() {
    const nextItems = generateUuidBatch(Number(count));
    const nextHistory = [...nextItems, ...history].slice(0, 20);
    setItems(nextItems);
    setHistory(nextHistory);
    storeUuidHistory(nextHistory);
  }
  useToolKeyboardActions({
    getCopyText: () => items.join("\n"),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={items.join("\n")}
      input={
        <div className="field-grid">
          <Field label="How many UUIDs">
            <input
              className="range-field"
              max="100"
              min="1"
              onChange={(event) => setCount(Number(event.target.value))}
              type="range"
              value={count}
            />
          </Field>
          <span className="pill">{count} UUIDs</span>
        </div>
      }
      onClear={() => setItems([])}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {items.length ? <div className="mono-output">{items.join("\n")}</div> : null}
          {history.length ? (
            <div className="result-card">
              <span className="result-card__label">Recent history</span>
              <div className="mono-output">{history.join("\n")}</div>
            </div>
          ) : null}
        </div>
      }
      outputReady={Boolean(items.length || history.length)}
      runLabel="Generate UUIDs"
    />
  );
}

export function CodeDiffTool() {
  const [left, setLeft] = useState("const message = 'hello';\nconsole.log(message);");
  const [right, setRight] = useState("const message = 'hello world';\nconsole.info(message);");
  const [diff, setDiff] = useState(null);

  function handleRun() {
    setDiff(getLineDiff(left, right));
  }

  useToolKeyboardActions({
    getCopyText: () => `${left}\n\n---\n\n${right}`,
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={diff ? `${left}\n\n---\n\n${right}` : ""}
      input={
        <div className="code-grid-two">
          <Field label="Before">
            <CodeEditor language="javascript" onChange={setLeft} value={left} />
          </Field>
          <Field label="After">
            <CodeEditor language="javascript" onChange={setRight} value={right} />
          </Field>
        </div>
      }
      onClear={() => setDiff(null)}
      onRun={handleRun}
      output={
        diff ? (
          <div className="diff-view">
            <div className="diff-column">
              {diff.leftLines.map((line) => (
                <div
                  className={`diff-line ${line.tone === "removed" ? "diff-line--removed" : ""}`}
                  key={`left-${line.number}-${line.text}`}
                >
                  <span className="diff-line__number">{line.number}</span>
                  <span>{line.text || " "}</span>
                </div>
              ))}
            </div>
            <div className="diff-column">
              {diff.rightLines.map((line) => (
                <div
                  className={`diff-line ${line.tone === "added" ? "diff-line--added" : ""}`}
                  key={`right-${line.number}-${line.text}`}
                >
                  <span className="diff-line__number">{line.number}</span>
                  <span>{line.text || " "}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null
      }
      outputReady={Boolean(diff)}
      runLabel="Compare code"
    />
  );
}

export function CurlConverterTool() {
  const [input, setInput] = useState(
    `curl -X POST "https://api.example.com/users" -H "Content-Type: application/json" -d '{"name":"DevDen"}'`
  );
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleRun() {
    try {
      setResult(convertCurlCommand(input));
      setError("");
    } catch (runError) {
      setError(runError.message);
      setResult(null);
    }
  }

  useToolKeyboardActions({
    getCopyText: () => (result ? result.fetchCode : ""),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={result ? result.fetchCode : ""}
      input={
        <Field label="cURL command">
          <textarea
            className="textarea-field"
            onChange={(event) => setInput(event.target.value)}
            value={input}
          />
        </Field>
      }
      onClear={() => setResult(null)}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {result ? (
            <>
              <div className="stat-grid">
                <div className="stat-card">
                  <span className="stat-card__label">Method</span>
                  <strong className="stat-card__value">{result.method}</strong>
                </div>
                <div className="stat-card">
                  <span className="stat-card__label">URL</span>
                  <strong className="stat-card__value">{result.url}</strong>
                </div>
              </div>
              <Field label="fetch()">
                <CodeEditor editable={false} language="javascript" value={result.fetchCode} />
              </Field>
              <Field label="axios">
                <CodeEditor editable={false} language="javascript" value={result.axiosCode} />
              </Field>
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(result || error)}
      runLabel="Convert cURL"
    />
  );
}
