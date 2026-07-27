import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  code: string;
  language: string;
  onChange: (value: string) => void;
}

function CodeEditor({
  code,
  language,
  onChange,
}: CodeEditorProps) {
  return (
    <Editor
      height="100%"
      defaultLanguage={language}
      language={language}
      value={code}
      theme="vs-dark"
      options={{
        minimap: {
          enabled: true,
        },
        fontSize: 15,
        fontLigatures: true,
        smoothScrolling: true,
        automaticLayout: true,
        wordWrap: "on",
        scrollBeyondLastLine: false,
        cursorBlinking: "smooth",
        cursorSmoothCaretAnimation: "on",
        renderWhitespace: "selection",
        padding: {
          top: 16,
        },
      }}
      onChange={(value) => onChange(value ?? "")}
    />
  );
}

export default CodeEditor;