"use client";

import beautify from "js-beautify";
import CryptoJS from "crypto-js";
import cronstrue from "cronstrue";
import { CronExpressionParser } from "cron-parser";
import { diffChars, diffLines, diffWords } from "diff";

const jsBeautify = beautify.js ?? beautify.js_beautify ?? beautify;

export const CURRENT_OPENAI_PRICING = {
  label: "GPT-5.4 mini",
  inputPerMillion: 0.75,
  outputPerMillion: 4.5,
  source: "OpenAI API pricing page checked on April 18, 2026.",
};

export const httpStatusCatalog = [
  {
    code: 100,
    title: "Continue",
    range: "1xx",
    meaning: "The server received the first part of the request and wants the rest.",
    usage: "Large uploads or clients that send an Expect header.",
    fun: "The API equivalent of someone saying, 'go on, I’m listening.'",
  },
  {
    code: 101,
    title: "Switching Protocols",
    range: "1xx",
    meaning: "The server is moving to another protocol such as WebSocket.",
    usage: "Upgrade requests for realtime connections.",
    fun: "HTTP changing outfits mid-conversation.",
  },
  {
    code: 200,
    title: "OK",
    range: "2xx",
    meaning: "The request succeeded and the response contains the expected data.",
    usage: "Standard success for reads and general requests.",
    fun: "Everything is fine. Nobody panic.",
  },
  {
    code: 201,
    title: "Created",
    range: "2xx",
    meaning: "The request succeeded and a new resource was created.",
    usage: "POST endpoints that create records or resources.",
    fun: "Your API just became a parent.",
  },
  {
    code: 202,
    title: "Accepted",
    range: "2xx",
    meaning: "The request was accepted for processing, but is not done yet.",
    usage: "Queued jobs, background tasks, or async workflows.",
    fun: "The server put it on the to-do list.",
  },
  {
    code: 204,
    title: "No Content",
    range: "2xx",
    meaning: "The request succeeded and there is nothing useful to send back.",
    usage: "Deletes, toggles, or updates where the client already has state.",
    fun: "Success, but make it minimal.",
  },
  {
    code: 301,
    title: "Moved Permanently",
    range: "3xx",
    meaning: "The resource lives at a new permanent URL.",
    usage: "Permanent route moves and canonical redirects.",
    fun: "The API left a forwarding address.",
  },
  {
    code: 302,
    title: "Found",
    range: "3xx",
    meaning: "The resource is temporarily somewhere else.",
    usage: "Temporary redirects during flows or experiments.",
    fun: "Not gone, just on a coffee break.",
  },
  {
    code: 304,
    title: "Not Modified",
    range: "3xx",
    meaning: "The cached version is still valid.",
    usage: "Conditional GET requests with ETag or Last-Modified.",
    fun: "Your browser was right the first time.",
  },
  {
    code: 400,
    title: "Bad Request",
    range: "4xx",
    meaning: "The server could not understand the request.",
    usage: "Validation failures, bad JSON, or malformed parameters.",
    fun: "The server read your message and blinked twice.",
  },
  {
    code: 401,
    title: "Unauthorized",
    range: "4xx",
    meaning: "Authentication is required or missing.",
    usage: "Missing or invalid tokens, sessions, or credentials.",
    fun: "You shall not pass without a badge.",
  },
  {
    code: 403,
    title: "Forbidden",
    range: "4xx",
    meaning: "The server understood the request but will not allow it.",
    usage: "Permissions, role checks, or blocked actions.",
    fun: "The bouncer knows you, and still says no.",
  },
  {
    code: 404,
    title: "Not Found",
    range: "4xx",
    meaning: "The requested resource does not exist.",
    usage: "Missing routes, records, or files.",
    fun: "The API equivalent of yelling into the void.",
  },
  {
    code: 405,
    title: "Method Not Allowed",
    range: "4xx",
    meaning: "The route exists, but not for this HTTP method.",
    usage: "POST to a GET-only route, or DELETE where it is unsupported.",
    fun: "Right door, wrong knock.",
  },
  {
    code: 409,
    title: "Conflict",
    range: "4xx",
    meaning: "The request conflicts with the current resource state.",
    usage: "Duplicate writes, version mismatches, or concurrency issues.",
    fun: "Two clients entered. One state survived.",
  },
  {
    code: 410,
    title: "Gone",
    range: "4xx",
    meaning: "The resource used to exist, but has been intentionally removed.",
    usage: "Sunset endpoints or deleted public assets.",
    fun: "This one isn’t just missing. It has moved on emotionally.",
  },
  {
    code: 418,
    title: "I'm a teapot",
    range: "4xx",
    meaning: "A joke status from an April Fools RFC.",
    usage: "Playful demos, easter eggs, or friendly rejection pages.",
    fun: "The server chose whimsy over utility.",
  },
  {
    code: 422,
    title: "Unprocessable Content",
    range: "4xx",
    meaning: "The request shape is valid, but the content fails validation.",
    usage: "Forms, schema validation, or business-rule failures.",
    fun: "The syntax was fine. The vibes were not.",
  },
  {
    code: 429,
    title: "Too Many Requests",
    range: "4xx",
    meaning: "The client hit a rate limit.",
    usage: "Burst control, abuse prevention, and API quotas.",
    fun: "The server needs you to calm down.",
  },
  {
    code: 500,
    title: "Internal Server Error",
    range: "5xx",
    meaning: "The server hit an unexpected error.",
    usage: "Uncaught exceptions, bad deploys, or surprise nulls.",
    fun: "Somewhere, a stack trace is sweating.",
  },
  {
    code: 501,
    title: "Not Implemented",
    range: "5xx",
    meaning: "The server does not support the requested capability.",
    usage: "Stub endpoints or unsupported methods on older services.",
    fun: "The feature is still a Jira ticket.",
  },
  {
    code: 502,
    title: "Bad Gateway",
    range: "5xx",
    meaning: "A gateway or proxy got a bad response from an upstream service.",
    usage: "Reverse proxies, API gateways, or chained services.",
    fun: "Your server called another server and regretted it.",
  },
  {
    code: 503,
    title: "Service Unavailable",
    range: "5xx",
    meaning: "The server is temporarily unable to handle the request.",
    usage: "Maintenance, overload, or autoscaling lag.",
    fun: "The API put up an 'out to lunch' sign.",
  },
  {
    code: 504,
    title: "Gateway Timeout",
    range: "5xx",
    meaning: "A gateway waited too long for an upstream response.",
    usage: "Slow dependent services or expired time budgets.",
    fun: "Someone upstream left the message on read.",
  },
];

export const gitignorePresets = {
  Node: `node_modules/
.next/
dist/
coverage/
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*
.env
.env.local
`,
  Python: `__pycache__/
*.py[cod]
.venv/
venv/
.pytest_cache/
.mypy_cache/
.env
`,
  React: `build/
.eslintcache
*.tsbuildinfo
`,
  Next: `.next/
out/
`,
  TypeScript: `*.tsbuildinfo
`,
  Docker: `.docker/
docker-compose.override.yml
`,
  VSCode: `.vscode/
`,
  macOS: `.DS_Store
`,
  Linux: `*~
`,
};

const loremThemes = {
  Classic: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  ],
  "Code-themed": [
    "The interface shipped before lunch, but the edge cases stayed for the sprint review.",
    "Functions became utilities, utilities became dependencies, and dependencies became a personality trait.",
    "Every clean refactor begins with one brave rename and three tabs of docs.",
    "The build turned green, which felt suspicious enough to deserve a second run.",
  ],
  "Startup BS": [
    "Our platform operationalizes cross-functional leverage across the innovation surface area.",
    "We unlock asynchronous alignment by productizing velocity around the customer journey.",
    "The roadmap prioritizes scalable wins that compound downstream stakeholder value.",
    "We are rethinking execution as a service for modern digital teams.",
  ],
  "Dark Humor Dev": [
    "The bug was not reproducible until the demo, which means it was always planning something.",
    "We deployed confidence to production and rolled back reality fifteen minutes later.",
    "The stack trace was technically helpful if you already knew the answer.",
    "Nothing says stability like a hotfix named final-final-real-fix.",
  ],
};

export const errorPatternCatalog = [
  {
    pattern: /Cannot read properties of undefined|Cannot read property/i,
    title: "Reading from something that does not exist yet",
    cause:
      "A variable or object path is undefined at runtime, and the code tries to read a property from it.",
    fixes: [
      "Log the parent object before the failing line.",
      "Add null checks or optional chaining for uncertain data.",
      "Trace where the missing value should have been initialized.",
    ],
  },
  {
    pattern: /is not a function/i,
    title: "Calling a value that is not callable",
    cause:
      "The thing being invoked is not actually a function, often because of a typo, bad import, or changed return value.",
    fixes: [
      "Log the value and confirm its type before calling it.",
      "Check named versus default imports.",
      "Verify the API still returns the same shape you expect.",
    ],
  },
  {
    pattern: /Unexpected token </i,
    title: "Expected JSON but received HTML",
    cause:
      "A fetch call likely returned an HTML error page or app shell instead of JSON, often because of a wrong route or failed proxy.",
    fixes: [
      "Open the network response and inspect the actual body.",
      "Verify the request URL and method.",
      "Check whether auth, rewrites, or dev proxies redirected the request.",
    ],
  },
  {
    pattern: /MODULE_NOT_FOUND|Cannot find module/i,
    title: "Missing or misresolved dependency",
    cause:
      "The runtime cannot resolve a file or package that the code is importing.",
    fixes: [
      "Check the import path spelling and extension rules.",
      "Make sure the package is installed and present in package.json.",
      "Verify aliases or tsconfig/jsconfig path mapping.",
    ],
  },
  {
    pattern: /EADDRINUSE/i,
    title: "Port already in use",
    cause:
      "Another process is already listening on the requested port.",
    fixes: [
      "Stop the existing process on that port.",
      "Run the app on a different port.",
      "Check whether a previous dev server is still running in the background.",
    ],
  },
  {
    pattern: /ECONNREFUSED/i,
    title: "Connection refused",
    cause:
      "The target host or port is reachable enough to answer, but nothing is accepting the connection there.",
    fixes: [
      "Confirm the service is actually running.",
      "Verify the host, port, and protocol are correct.",
      "Check local firewall, container, or proxy settings.",
    ],
  },
  {
    pattern: /Hydration failed|did not match/i,
    title: "Server and client rendered different markup",
    cause:
      "The HTML generated on the server does not match what React created on the client during hydration.",
    fixes: [
      "Move browser-only state behind useEffect.",
      "Avoid rendering random, time-based, or localStorage values during SSR.",
      "Check conditional branches that behave differently between server and browser.",
    ],
  },
  {
    pattern: /CORS|Access-Control-Allow-Origin|preflight/i,
    title: "Browser blocked a cross-origin request",
    cause:
      "The remote server did not allow this origin, method, or header combination.",
    fixes: [
      "Respond with the correct Access-Control-Allow-* headers.",
      "Handle preflight OPTIONS requests when custom headers or methods are involved.",
      "Avoid wildcard origins when sending credentials.",
    ],
  },
  {
    pattern: /permission denied|EPERM|EACCES/i,
    title: "Permission problem",
    cause:
      "The current process lacks permission to read, write, execute, or bind something.",
    fixes: [
      "Check ownership and file permissions.",
      "Avoid protected directories if you do not need them.",
      "Run the process with the correct access level only if truly necessary.",
    ],
  },
];

export function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}

export function safeJsonParse(input) {
  return JSON.parse(input);
}

export function formatJsonInput(input) {
  const parsed = JSON.parse(input);
  return jsBeautify(JSON.stringify(parsed), {
    indent_size: 2,
    preserve_newlines: true,
  });
}

export function encodeBase64Text(input) {
  return window.btoa(unescape(encodeURIComponent(input)));
}

export function decodeBase64Text(input) {
  return decodeURIComponent(escape(window.atob(input)));
}

export function base64UrlDecode(input) {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return decodeBase64Text(padded);
}

export function decodeJwtToken(token) {
  const parts = token.trim().split(".");

  if (parts.length !== 3) {
    throw new Error("JWTs must contain header, payload, and signature parts.");
  }

  const [headerRaw, payloadRaw, signature] = parts;
  const header = JSON.parse(base64UrlDecode(headerRaw));
  const payload = JSON.parse(base64UrlDecode(payloadRaw));

  return { header, payload, signature };
}

export function getJwtStatus(payload) {
  if (!payload?.exp) {
    return {
      label: "No expiry claim",
      tone: "warning",
      countdown: "This token does not include an exp field.",
    };
  }

  const expiresAt = new Date(payload.exp * 1000);
  const difference = expiresAt.getTime() - Date.now();

  if (difference <= 0) {
    return {
      label: "Expired",
      tone: "danger",
      countdown: `Expired ${formatRelativeDistance(Math.abs(difference))} ago`,
      expiresAt,
    };
  }

  return {
    label: "Active",
    tone: "success",
    countdown: `Expires in ${formatRelativeDistance(difference)}`,
    expiresAt,
  };
}

export function explainCronExpression(expression) {
  return cronstrue.toString(expression, {
    use24HourTimeFormat: false,
  });
}

export function getCronRuns(expression, count = 5) {
  const interval = CronExpressionParser.parse(expression, {
    currentDate: new Date(),
  });
  return interval.take(count).map((item) => new Date(item.toString()));
}

export function getCronScheduleMatrix(expression) {
  const interval = CronExpressionParser.parse(expression, {
    currentDate: new Date(),
  });
  const fields = interval.fields;
  const hourValues = fields.hour.values.filter((value) => Number.isInteger(value));
  const weekdayValues = fields.dayOfWeek.values.filter((value) =>
    Number.isInteger(value)
  );
  const hourSet = new Set(hourValues.length ? hourValues : Array.from({ length: 24 }, (_, hour) => hour));
  const weekdaySet = new Set(
    weekdayValues.length
      ? weekdayValues.map((value) => (value === 7 ? 0 : value))
      : Array.from({ length: 7 }, (_, weekday) => weekday)
  );

  return Array.from({ length: 7 }, (_, weekday) =>
    Array.from({ length: 24 }, (_, hour) => weekdaySet.has(weekday) && hourSet.has(hour))
  );
}

function clampChannel(value) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

export function parseColorValue(input) {
  const trimmed = input.trim();

  if (/^#([\da-f]{3}|[\da-f]{6})$/i.test(trimmed)) {
    const normalized =
      trimmed.length === 4
        ? `#${trimmed
            .slice(1)
            .split("")
            .map((character) => `${character}${character}`)
            .join("")}`
        : trimmed.toUpperCase();
    return hexToColorResult(normalized);
  }

  const rgbMatch = trimmed.match(
    /^rgb\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*\)$/i
  );
  if (rgbMatch) {
    return rgbToColorResult(
      Number(rgbMatch[1]),
      Number(rgbMatch[2]),
      Number(rgbMatch[3])
    );
  }

  const hslMatch = trimmed.match(
    /^hsl\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})%\s*[,\s]\s*(\d{1,3})%\s*\)$/i
  );
  if (hslMatch) {
    return hslToColorResult(
      Number(hslMatch[1]),
      Number(hslMatch[2]),
      Number(hslMatch[3])
    );
  }

  throw new Error("Use HEX, rgb(r, g, b), or hsl(h, s%, l%) input.");
}

function hexToColorResult(hex) {
  const value = hex.replace("#", "");
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  return rgbToColorResult(red, green, blue);
}

function rgbToColorResult(red, green, blue) {
  const safeRed = clampChannel(red);
  const safeGreen = clampChannel(green);
  const safeBlue = clampChannel(blue);
  const hex = `#${[safeRed, safeGreen, safeBlue]
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
  const hsl = rgbToHsl(safeRed, safeGreen, safeBlue);

  return {
    hex,
    rgb: `rgb(${safeRed}, ${safeGreen}, ${safeBlue})`,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    tailwind: `bg-[${hex}] text-[${hex}] border-[${hex}]`,
    swatch: hex,
  };
}

function hslToColorResult(hue, saturation, lightness) {
  const { r, g, b } = hslToRgb(hue, saturation, lightness);
  return rgbToColorResult(r, g, b);
}

function rgbToHsl(red, green, blue) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  const difference = max - min;

  if (difference !== 0) {
    s = difference / (1 - Math.abs(2 * l - 1));

    switch (max) {
      case r:
        h = 60 * (((g - b) / difference) % 6);
        break;
      case g:
        h = 60 * ((b - r) / difference + 2);
        break;
      default:
        h = 60 * ((r - g) / difference + 4);
        break;
    }
  }

  return {
    h: Math.round(h < 0 ? h + 360 : h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function hslToRgb(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const saturation = Math.max(0, Math.min(100, s)) / 100;
  const lightness = Math.max(0, Math.min(100, l)) / 100;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const segment = hue / 60;
  const x = chroma * (1 - Math.abs((segment % 2) - 1));
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (segment >= 0 && segment < 1) {
    r1 = chroma;
    g1 = x;
  } else if (segment < 2) {
    r1 = x;
    g1 = chroma;
  } else if (segment < 3) {
    g1 = chroma;
    b1 = x;
  } else if (segment < 4) {
    g1 = x;
    b1 = chroma;
  } else if (segment < 5) {
    r1 = x;
    b1 = chroma;
  } else {
    r1 = chroma;
    b1 = x;
  }

  const match = lightness - chroma / 2;

  return {
    r: Math.round((r1 + match) * 255),
    g: Math.round((g1 + match) * 255),
    b: Math.round((b1 + match) * 255),
  };
}

export function generateUuidBatch(count) {
  return Array.from({ length: count }, () => globalThis.crypto.randomUUID());
}

export function getLineDiff(left, right) {
  const parts = diffLines(left, right);
  const leftLines = [];
  const rightLines = [];
  let leftNumber = 1;
  let rightNumber = 1;

  for (const part of parts) {
    const lines = part.value.split("\n");
    if (lines[lines.length - 1] === "") {
      lines.pop();
    }

    if (part.added) {
      for (const line of lines) {
        rightLines.push({
          number: rightNumber++,
          text: line,
          tone: "added",
        });
      }
      continue;
    }

    if (part.removed) {
      for (const line of lines) {
        leftLines.push({
          number: leftNumber++,
          text: line,
          tone: "removed",
        });
      }
      continue;
    }

    for (const line of lines) {
      const nextLeft = {
        number: leftNumber++,
        text: line,
        tone: "unchanged",
      };
      const nextRight = {
        number: rightNumber++,
        text: line,
        tone: "unchanged",
      };
      leftLines.push(nextLeft);
      rightLines.push(nextRight);
    }
  }

  return { leftLines, rightLines };
}

export function getWordDiff(before, after) {
  return diffWords(before, after);
}

export function getCharacterDiff(before, after) {
  return diffChars(before, after);
}

function tokenizeShell(command) {
  return (
    command.match(/"[^"]*"|'[^']*'|\S+/g)?.map((token) =>
      token.replace(/^['"]|['"]$/g, "")
    ) ?? []
  );
}

export function convertCurlCommand(command) {
  const tokens = tokenizeShell(command.trim());
  if (!tokens.length || tokens[0] !== "curl") {
    throw new Error("Start the command with curl.");
  }

  const headers = {};
  let method = "GET";
  let url = "";
  let body = "";

  for (let index = 1; index < tokens.length; index += 1) {
    const token = tokens[index];
    const nextToken = tokens[index + 1];

    if (!token) {
      continue;
    }

    if (token === "-X" || token === "--request") {
      method = nextToken?.toUpperCase() ?? method;
      index += 1;
      continue;
    }

    if (token === "-H" || token === "--header") {
      if (nextToken?.includes(":")) {
        const [key, ...rest] = nextToken.split(":");
        headers[key.trim()] = rest.join(":").trim();
      }
      index += 1;
      continue;
    }

    if (
      token === "-d" ||
      token === "--data" ||
      token === "--data-raw" ||
      token === "--data-binary"
    ) {
      body = nextToken ?? body;
      if (method === "GET") {
        method = "POST";
      }
      index += 1;
      continue;
    }

    if (token === "-u" || token === "--user") {
      headers.Authorization = `Basic ${window.btoa(nextToken ?? "")}`;
      index += 1;
      continue;
    }

    if (/^https?:\/\//i.test(token)) {
      url = token;
    }
  }

  if (!url) {
    throw new Error("No request URL was found in the cURL command.");
  }

  if (body && !headers["Content-Type"] && body.trim().startsWith("{")) {
    headers["Content-Type"] = "application/json";
  }

  const headerObject =
    Object.keys(headers).length > 0
      ? `headers: ${JSON.stringify(headers, null, 2)},`
      : "";
  const bodyLine = body ? `body: ${JSON.stringify(body)},` : "";
  const fetchCode = jsBeautify(
    `fetch("${url}", {
      method: "${method}",
      ${headerObject}
      ${bodyLine}
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
      });`,
    { indent_size: 2 }
  );

  const axiosCode = jsBeautify(
    `axios({
      url: "${url}",
      method: "${method.toLowerCase()}",
      ${headerObject}
      ${body ? `data: ${JSON.stringify(body)},` : ""}
    }).then((response) => {
      console.log(response.data);
    });`,
    { indent_size: 2 }
  );

  return {
    url,
    method,
    headers,
    body,
    fetchCode,
    axiosCode,
  };
}

export function explainCorsIssue(message) {
  const normalized = message.toLowerCase();

  if (normalized.includes("access-control-allow-origin")) {
    return {
      title: "The server did not allow your origin",
      explanation:
        "Your browser sent a cross-origin request, but the response did not include an Access-Control-Allow-Origin header that matches your app.",
      fixes: [
        "Return Access-Control-Allow-Origin with your frontend origin or an allowed list.",
        "If this is a public endpoint, consider allowing the exact origin instead of relying on guesswork.",
        "Do not try to fix this from the frontend alone. The server has to opt in.",
      ],
    };
  }

  if (normalized.includes("preflight") || normalized.includes("options")) {
    return {
      title: "The preflight request failed",
      explanation:
        "Before your real request, the browser sent an OPTIONS check. The server either rejected it or did not return the required CORS headers.",
      fixes: [
        "Handle OPTIONS requests on the route.",
        "Return Access-Control-Allow-Methods and Access-Control-Allow-Headers with the values you actually use.",
        "Keep custom headers minimal when possible to simplify preflight handling.",
      ],
    };
  }

  if (normalized.includes("credentials") && normalized.includes("*")) {
    return {
      title: "Credentials are incompatible with wildcard origins",
      explanation:
        "A request using cookies or auth credentials cannot be allowed with Access-Control-Allow-Origin set to *.",
      fixes: [
        "Return the exact frontend origin instead of *.",
        "Also return Access-Control-Allow-Credentials: true if credentials are intended.",
        "Confirm fetch uses credentials only when necessary.",
      ],
    };
  }

  return {
    title: "A browser CORS rule blocked the request",
    explanation:
      "The browser believes the response is missing one of the permissions needed for this cross-origin request.",
    fixes: [
      "Check the network tab for the OPTIONS request and the final request.",
      "Verify origin, method, headers, and credential settings match the server response.",
      "Make sure the server returns CORS headers on error responses too.",
    ],
  };
}

export function generateMetaTags(values) {
  const tags = [
    `<title>${values.title}</title>`,
    `<meta name="description" content="${values.description}" />`,
    `<meta property="og:title" content="${values.title}" />`,
    `<meta property="og:description" content="${values.description}" />`,
    `<meta property="og:image" content="${values.image}" />`,
    `<meta property="og:url" content="${values.url}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${values.title}" />`,
    `<meta name="twitter:description" content="${values.description}" />`,
    `<meta name="twitter:image" content="${values.image}" />`,
  ];
  return tags.join("\n");
}

export function scorePassword(password) {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 2) {
    return { label: "Weak", tone: "danger", value: 35 };
  }
  if (score <= 4) {
    return { label: "Good", tone: "warning", value: 68 };
  }
  return { label: "Strong", tone: "success", value: 100 };
}

export function generatePasswords({
  includeLowercase,
  includeNumbers,
  includeSymbols,
  includeUppercase,
  length,
  quantity,
}) {
  let characterSet = "";
  if (includeUppercase) characterSet += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (includeLowercase) characterSet += "abcdefghijklmnopqrstuvwxyz";
  if (includeNumbers) characterSet += "0123456789";
  if (includeSymbols) characterSet += "!@#$%^&*()_+-={}[]<>?";

  if (!characterSet) {
    throw new Error("Enable at least one character set.");
  }

  const randomValues = new Uint32Array(length * quantity);
  globalThis.crypto.getRandomValues(randomValues);

  return Array.from({ length: quantity }, (_, itemIndex) =>
    Array.from({ length }, (_, characterIndex) => {
      const offset = itemIndex * length + characterIndex;
      return characterSet[randomValues[offset] % characterSet.length];
    }).join("")
  );
}

export function hashInput({ text, key = "", useHmac = false }) {
  if (useHmac) {
    return {
      MD5: CryptoJS.HmacMD5(text, key).toString(),
      SHA1: CryptoJS.HmacSHA1(text, key).toString(),
      SHA256: CryptoJS.HmacSHA256(text, key).toString(),
      SHA512: CryptoJS.HmacSHA512(text, key).toString(),
    };
  }

  return {
    MD5: CryptoJS.MD5(text).toString(),
    SHA1: CryptoJS.SHA1(text).toString(),
    SHA256: CryptoJS.SHA256(text).toString(),
    SHA512: CryptoJS.SHA512(text).toString(),
  };
}

export function transformUrlValue(value, mode) {
  return mode === "encode" ? encodeURIComponent(value) : decodeURIComponent(value);
}

export function normalizeDomainInput(input) {
  const trimmed = input.trim();
  if (!trimmed) return "";

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    return new URL(withProtocol).hostname;
  } catch {
    return trimmed.replace(/^https?:\/\//i, "").split("/")[0];
  }
}

export function normalizeSslResult(payload, domain) {
  const source = payload?.certificate ?? payload?.cert ?? payload ?? {};

  const issuer =
    source.issuer ||
    source.issued_by ||
    source.issuer_name ||
    source.issuerOrganization ||
    "Unknown issuer";

  const expiresRaw =
    source.valid_to ||
    source.valid_till ||
    source.expires_at ||
    source.not_after ||
    source.expiry_date;
  const validFromRaw =
    source.valid_from || source.not_before || source.issued_at || source.start_date;
  const daysRemaining =
    Number(source.days_left ?? source.daysRemaining ?? source.days_until_expiry ?? NaN);
  const expiresAt = expiresRaw ? new Date(expiresRaw) : null;
  const validFrom = validFromRaw ? new Date(validFromRaw) : null;

  return {
    domain: source.host || source.hostname || source.domain || domain,
    issuer,
    expiresAt,
    validFrom,
    daysRemaining: Number.isFinite(daysRemaining)
      ? daysRemaining
      : expiresAt
        ? Math.ceil((expiresAt.getTime() - Date.now()) / 86400000)
        : null,
    raw: payload,
  };
}

export function countTextMetrics(input) {
  const words = input.trim() ? input.trim().split(/\s+/).length : 0;
  const characters = input.length;
  const gpt3Estimate = Math.ceil(characters / 4);
  const gpt4Estimate = Math.ceil(characters / 3.8);
  const currentCost =
    (gpt4Estimate / 1_000_000) * CURRENT_OPENAI_PRICING.inputPerMillion;

  return {
    words,
    characters,
    gpt3Estimate,
    gpt4Estimate,
    currentCost,
  };
}

export function generateLorem(theme, mode, count) {
  const sentences = loremThemes[theme] ?? loremThemes.Classic;

  if (mode === "words") {
    return sentences
      .join(" ")
      .split(/\s+/)
      .slice(0, count)
      .join(" ");
  }

  return Array.from({ length: count }, (_, index) => {
    const start = index % sentences.length;
    return Array.from({ length: 3 }, (_, sentenceIndex) => {
      return sentences[(start + sentenceIndex) % sentences.length];
    }).join(" ");
  }).join("\n\n");
}

export function generateCommitMessages(summary) {
  const normalized = summary.toLowerCase();
  let type = "feat";

  if (/fix|bug|error|repair|resolve/.test(normalized)) type = "fix";
  else if (/doc|readme|guide/.test(normalized)) type = "docs";
  else if (/refactor|cleanup|rename|restructure/.test(normalized)) type = "refactor";
  else if (/test|spec|coverage/.test(normalized)) type = "test";
  else if (/deps|dependency|chore|config/.test(normalized)) type = "chore";

  return [
    `${type}: ${summary}`,
    `${type}: improve ${summary}`,
    `${type}: wrap up ${summary}`,
  ];
}

export function buildGitignore(selectedTags) {
  const seen = new Set();
  const sections = selectedTags
    .filter((tag) => gitignorePresets[tag])
    .map((tag) => {
      const lines = gitignorePresets[tag]
        .split("\n")
        .filter(Boolean)
        .filter((line) => {
          if (seen.has(line)) return false;
          seen.add(line);
          return true;
        });
      return `# ${tag}\n${lines.join("\n")}`;
    });

  return sections.join("\n\n");
}

export function buildReadme(values) {
  const featureLines = values.features
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `- ${line}`)
    .join("\n");
  const stackLine = values.stack
    .split(",")
    .map((line) => line.trim())
    .filter(Boolean)
    .join(", ");

  return `# ${values.name}

${values.description}

## Tech Stack

${stackLine || "Add your stack here."}

## Features

${featureLines || "- Add your key features here."}

## Installation

\`\`\`bash
${values.installation || "npm install\nnpm run dev"}
\`\`\`

## Usage

${values.usage || "Describe how to run or use the project."}

## Contributing

Pull requests and issue reports are welcome.
`;
}

export function buildStandups(values) {
  const did = values.did.trim() || "No completed work noted.";
  const next = values.next.trim() || "No next steps noted.";
  const blockers = values.blockers.trim() || "No blockers.";

  return {
    Slack: `Yesterday: ${did}\nToday: ${next}\nBlockers: ${blockers}`,
    Email: `Hello team,\n\nHere is my standup update.\n\nWhat I did:\n${did}\n\nWhat I will do:\n${next}\n\nBlockers:\n${blockers}\n`,
    Bullet: `- Did: ${did}\n- Next: ${next}\n- Blockers: ${blockers}`,
  };
}

export function explainErrorMessage(input) {
  const matched = errorPatternCatalog.find((item) => item.pattern.test(input));

  if (matched) {
    return matched;
  }

  return {
    title: "General runtime or tooling failure",
    cause:
      "The error does not match one of the common patterns in this local explainer, so it needs a closer read of the failing file and call stack.",
    fixes: [
      "Start with the first stack frame in your own code, not the last library frame.",
      "Look for the earliest cause, because later errors are often downstream noise.",
      "Re-run with smaller input or added logs around the failing branch.",
    ],
  };
}

export function formatRelativeDistance(milliseconds) {
  const minutes = Math.floor(milliseconds / 60000);
  const hours = Math.floor(milliseconds / 3600000);
  const days = Math.floor(milliseconds / 86400000);

  if (days > 0) return `${days} day${days === 1 ? "" : "s"}`;
  if (hours > 0) return `${hours} hour${hours === 1 ? "" : "s"}`;
  return `${Math.max(1, minutes)} minute${minutes === 1 ? "" : "s"}`;
}

export function formatDateTime(value) {
  if (!value) {
    return "Unknown";
  }

  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function computeLimiterResult({ algorithm, history, limit, now, state }) {
  if (algorithm === "fixed-window") {
    const windowStart = Math.floor(now / 1000) * 1000;
    const inWindow = history.filter((time) => time >= windowStart).length;
    return {
      accepted: inWindow < limit,
      state,
    };
  }

  if (algorithm === "sliding-window") {
    const recent = history.filter((time) => now - time < 1000).length;
    return {
      accepted: recent < limit,
      state,
    };
  }

  const refillRate = limit;
  const elapsedSeconds = (now - state.lastRefill) / 1000;
  const nextTokens = Math.min(limit, state.tokens + elapsedSeconds * refillRate);
  const accepted = nextTokens >= 1;

  return {
    accepted,
    state: {
      tokens: accepted ? nextTokens - 1 : nextTokens,
      lastRefill: now,
    },
  };
}
