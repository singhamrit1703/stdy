import { useEffect } from "react";
import Editor, { type Monaco } from "@monaco-editor/react";
import { Play } from "lucide-react";

import Tabs from "./Tabs";
import { useEditor } from "../../context/EditorContext";
import { useTerminal } from "../../context/TerminalContext";
import { updateFile } from "../../services/fileApi";

const CPP_KEYWORDS = [
  "int", "float", "double", "char", "bool", "void", "class", "struct",
  "public", "private", "protected", "virtual", "const", "static", "return",
  "if", "else", "for", "while", "do", "switch", "case", "break", "continue",
  "include", "namespace", "using", "std", "vector", "string", "map", "set",
  "pair", "auto", "template", "typename", "new", "delete", "nullptr", "cout",
  "cin", "endl", "size", "push_back", "pop_back", "begin", "end", "sort",
];

const PYTHON_KEYWORDS = [
  "def", "class", "return", "if", "elif", "else", "for", "while", "break",
  "continue", "import", "from", "as", "with", "try", "except", "finally",
  "raise", "lambda", "print", "len", "range", "list", "dict", "set", "tuple",
  "str", "int", "float", "bool", "True", "False", "None", "self", "append",
  "sorted", "enumerate", "zip", "map", "filter",
];

function registerBasicSuggestions(monaco: Monaco) {
  monaco.languages.registerCompletionItemProvider("cpp", {
    provideCompletionItems: (model, position) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };
      return {
        suggestions: CPP_KEYWORDS.map((kw) => ({
          label: kw,
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: kw,
          range,
        })),
      };
    },
  });

  monaco.languages.registerCompletionItemProvider("python", {
    provideCompletionItems: (model, position) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };
      return {
        suggestions: PYTHON_KEYWORDS.map((kw) => ({
          label: kw,
          kind: monaco.languages.CompletionItemKind.Keyword,
          insertText: kw,
          range,
        })),
      };
    },
  });
}

function escapeForHereString(content: string) {
  // PowerShell here-strings break if a line starts with '@ — guard against it
  return content.replace(/^\s*'@/gm, " '@");
}

function buildRunCommand(fileName: string, extension: string, content: string): string | null {
  const safeContent = escapeForHereString(content);
  const ext = extension.toLowerCase();

  if (ext === "cpp" || ext === "cc" || ext === "cxx") {
    const src = `${fileName}.cpp`;
    const exe = `${fileName}.exe`;
    return [
      `@'`,
      safeContent,
      `'@ | Set-Content -Path "${src}"`,
      `g++ "${src}" -o "${exe}"; if ($?) { .\\${exe} }`,
    ].join("\r\n");
  }

  if (ext === "py") {
    const src = `${fileName}.py`;
    return [
      `@'`,
      safeContent,
      `'@ | Set-Content -Path "${src}"`,
      `python "${src}"`,
    ].join("\r\n");
  }

  return null;
}

const CodeEditor = () => {
  const { activeFile, updateContent } = useEditor();
  const { sendCommand, isReady } = useTerminal();

  useEffect(() => {
    if (!activeFile) return;

    const timer = setTimeout(() => {
      updateFile(activeFile.id, activeFile.content).catch(console.error);
    }, 1000);

    return () => clearTimeout(timer);
  }, [activeFile]);

  useEffect(() => {
    const save = async (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        if (!activeFile) return;
        await updateFile(activeFile.id, activeFile.content);
      }
    };
    window.addEventListener("keydown", save);
    return () => window.removeEventListener("keydown", save);
  }, [activeFile]);

  function handleRun() {
    if (!activeFile) return;
    const command = buildRunCommand(activeFile.name, activeFile.extension, activeFile.content);
    if (!command) {
      alert(`Running .${activeFile.extension} files isn't supported yet.`);
      return;
    }
    sendCommand(command);
  }

  // ✅ Run button is disabled until terminal is ready AND file is runnable
  const canRun =
    isReady &&
    activeFile &&
    ["cpp", "cc", "cxx", "py"].includes(activeFile.extension.toLowerCase());

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-zinc-700 bg-[#252526]">
        <Tabs />
        <button
          onClick={handleRun}
          disabled={!canRun}
          title={
            !isReady
              ? "Terminal connecting..."
              : !activeFile
              ? "No file open"
              : "Unsupported file type"
          }
          className="mr-2 flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium text-green-400 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:text-zinc-600"
        >
          <Play size={14} /> Run
        </button>
      </div>

      <div className="flex-1">
        <Editor
          height="100%"
          theme="vs-dark"
          language={activeFile?.extension.toLowerCase() ?? "plaintext"}
          value={activeFile?.content ?? ""}
          beforeMount={registerBasicSuggestions}
          onChange={(value) =>
            activeFile && updateContent(activeFile.id, value ?? "")
          }
          options={{
            automaticLayout: true,
            fontSize: 14,
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            quickSuggestions: true,
            suggestOnTriggerCharacters: true,
            wordBasedSuggestions: "matchingDocuments",
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;