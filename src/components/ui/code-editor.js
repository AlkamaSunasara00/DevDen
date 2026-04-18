"use client";

import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";

const languageMap = {
  javascript: javascript(),
  json: json(),
  text: [],
};

export function CodeEditor({
  editable = true,
  language = "text",
  onChange,
  placeholder = "",
  value = "",
}) {
  const extensions = languageMap[language] ?? languageMap.text;

  return (
    <div className="code-editor-shell">
      <CodeMirror
        basicSetup={{
          bracketMatching: true,
          foldGutter: false,
          highlightActiveLine: false,
          highlightActiveLineGutter: false,
          lineNumbers: true,
        }}
        editable={editable}
        extensions={Array.isArray(extensions) ? extensions : [extensions]}
        onChange={onChange}
        placeholder={placeholder}
        value={value}
      />
    </div>
  );
}
