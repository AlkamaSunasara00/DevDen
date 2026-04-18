"use client";

import { useState } from "react";
import { ToolPanels } from "@/components/ui/tool-panels";
import { DiffTokenView, Field, useToolKeyboardActions } from "@/components/tools/shared";
import {
  formatDateTime,
  generatePasswords,
  getCharacterDiff,
  hashInput,
  normalizeDomainInput,
  normalizeSslResult,
  scorePassword,
  transformUrlValue,
} from "@/lib/tool-utils";

export function PasswordGeneratorTool() {
  const [settings, setSettings] = useState({
    length: 16,
    quantity: 4,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });
  const [passwords, setPasswords] = useState([]);
  const averageStrength = passwords[0] ? scorePassword(passwords[0]) : null;

  function toggleSetting(key) {
    setSettings((current) => ({
      ...current,
      [key]: !current[key],
    }));
  }

  function handleRun() {
    setPasswords(generatePasswords(settings));
  }

  useToolKeyboardActions({
    getCopyText: () => passwords.join("\n"),
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={passwords.join("\n")}
      input={
        <div className="field-grid">
          <Field label="Password length">
            <input
              className="range-field"
              max="48"
              min="8"
              onChange={(event) =>
                setSettings((current) => ({
                  ...current,
                  length: Number(event.target.value),
                }))
              }
              type="range"
              value={settings.length}
            />
          </Field>
          <Field label="How many passwords">
            <input
              className="range-field"
              max="10"
              min="1"
              onChange={(event) =>
                setSettings((current) => ({
                  ...current,
                  quantity: Number(event.target.value),
                }))
              }
              type="range"
              value={settings.quantity}
            />
          </Field>
          <div className="checkbox-grid">
            {[
              ["includeUppercase", "Uppercase"],
              ["includeLowercase", "Lowercase"],
              ["includeNumbers", "Numbers"],
              ["includeSymbols", "Symbols"],
            ].map(([key, label]) => (
              <button
                className="checkbox-chip"
                key={key}
                onClick={() => toggleSetting(key)}
                type="button"
              >
                <input checked={settings[key]} readOnly type="checkbox" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      }
      onClear={() => setPasswords([])}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {averageStrength ? (
            <div className="stat-grid">
              <div className="stat-card">
                <span className="stat-card__label">Strength</span>
                <strong className="stat-card__value">{averageStrength.label}</strong>
              </div>
              <div className="stat-card">
                <span className="stat-card__label">Length</span>
                <strong className="stat-card__value">{settings.length}</strong>
              </div>
            </div>
          ) : null}
          {passwords.map((password, index) => (
            <div className="result-card" key={`password-${index}`}>
              <span className="result-card__label">Password {index + 1}</span>
              <div className="mono-output">{password}</div>
            </div>
          ))}
        </div>
      }
      outputReady={Boolean(passwords.length)}
      runLabel="Generate passwords"
    />
  );
}

export function HashGeneratorTool() {
  const [text, setText] = useState("DevDen");
  const [useHmac, setUseHmac] = useState(false);
  const [key, setKey] = useState("");
  const [result, setResult] = useState(null);

  function handleRun() {
    setResult(hashInput({ text, key, useHmac }));
  }

  useToolKeyboardActions({
    getCopyText: () =>
      result
        ? Object.entries(result)
            .map(([name, value]) => `${name}: ${value}`)
            .join("\n")
        : "",
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={
        result
          ? Object.entries(result)
              .map(([name, value]) => `${name}: ${value}`)
              .join("\n")
          : ""
      }
      input={
        <div className="field-grid">
          <Field label="Input text">
            <textarea
              className="textarea-field"
              onChange={(event) => setText(event.target.value)}
              value={text}
            />
          </Field>
          <button
            className={`button ${useHmac ? "button--primary" : "button--secondary"}`}
            onClick={() => setUseHmac((current) => !current)}
            type="button"
          >
            <span>{useHmac ? "HMAC enabled" : "Enable HMAC mode"}</span>
          </button>
          {useHmac ? (
            <Field label="HMAC key">
              <input
                className="text-input"
                onChange={(event) => setKey(event.target.value)}
                value={key}
              />
            </Field>
          ) : null}
        </div>
      }
      onClear={() => setResult(null)}
      onRun={handleRun}
      output={
        result ? (
          <div className="field-grid">
            {Object.entries(result).map(([name, value]) => (
              <div className="result-card" key={name}>
                <span className="result-card__label">{name}</span>
                <div className="mono-output">{value}</div>
              </div>
            ))}
          </div>
        ) : null
      }
      outputReady={Boolean(result)}
      runLabel="Hash input"
    />
  );
}

export function UrlEncoderTool() {
  const [mode, setMode] = useState("encode");
  const [value, setValue] = useState("https://devden.tools/?q=hello world&lang=en");
  const [result, setResult] = useState("");
  const [diff, setDiff] = useState([]);
  const [error, setError] = useState("");

  function handleRun() {
    try {
      const next = transformUrlValue(value, mode);
      setResult(next);
      setDiff(getCharacterDiff(value, next));
      setError("");
    } catch (runError) {
      setError(runError.message);
      setResult("");
      setDiff([]);
    }
  }

  useToolKeyboardActions({
    getCopyText: () => result,
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={result}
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
          <Field label="URL or query string">
            <textarea
              className="textarea-field"
              onChange={(event) => setValue(event.target.value)}
              value={value}
            />
          </Field>
        </div>
      }
      onClear={() => setResult("")}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {result ? (
            <>
              <div className="mono-output">{result}</div>
              <DiffTokenView parts={diff} />
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(result || error)}
      runLabel={mode === "encode" ? "Encode URL" : "Decode URL"}
    />
  );
}

export function SslCheckerTool() {
  const [domain, setDomain] = useState("github.com");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRun() {
    const host = normalizeDomainInput(domain);
    if (!host) {
      setError("Enter a domain name first.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`https://ssl-checker.io/api/v1/check/${host}`);
      if (!response.ok) {
        throw new Error("The SSL checker API did not return a successful response.");
      }

      const payload = await response.json();
      setResult(normalizeSslResult(payload, host));
    } catch (runError) {
      setError(
        `${runError.message} If this fails in-browser, the public endpoint may be rate-limiting or blocking cross-origin requests right now.`
      );
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  useToolKeyboardActions({
    getCopyText: () =>
      result
        ? JSON.stringify(
            {
              domain: result.domain,
              issuer: result.issuer,
              expiresAt: result.expiresAt,
              daysRemaining: result.daysRemaining,
            },
            null,
            2
          )
        : "",
    onRun: handleRun,
  });

  return (
    <ToolPanels
      copyText={
        result
          ? JSON.stringify(
              {
                domain: result.domain,
                issuer: result.issuer,
                expiresAt: result.expiresAt,
                daysRemaining: result.daysRemaining,
              },
              null,
              2
            )
          : ""
      }
      input={
        <Field label="Domain name">
          <input
            className="text-input"
            onChange={(event) => setDomain(event.target.value)}
            placeholder="openai.com"
            value={domain}
          />
        </Field>
      }
      isBusy={loading}
      onClear={() => setResult(null)}
      onRun={handleRun}
      output={
        <div className="field-grid">
          {error ? <div className="inline-error">{error}</div> : null}
          {result ? (
            <>
              <div className="stat-grid">
                <div className="stat-card">
                  <span className="stat-card__label">Domain</span>
                  <strong className="stat-card__value">{result.domain}</strong>
                </div>
                <div className="stat-card">
                  <span className="stat-card__label">Issuer</span>
                  <strong className="stat-card__value">{result.issuer}</strong>
                </div>
                <div className="stat-card">
                  <span className="stat-card__label">Days remaining</span>
                  <strong className="stat-card__value">
                    {result.daysRemaining ?? "Unknown"}
                  </strong>
                </div>
              </div>
              <div className="result-card">
                <span className="result-card__label">Validity period</span>
                <strong className="result-card__value">
                  {formatDateTime(result.validFrom)} to {formatDateTime(result.expiresAt)}
                </strong>
              </div>
              <div className="mono-output">{JSON.stringify(result.raw, null, 2)}</div>
            </>
          ) : null}
        </div>
      }
      outputReady={Boolean(result || error)}
      runLabel="Check SSL"
    />
  );
}
