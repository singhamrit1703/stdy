import { useEffect, useState, useRef } from "react";
import Editor, { type Monaco } from "@monaco-editor/react";
import { Play, Sparkles } from "lucide-react";

import Tabs from "./Tabs";
import { useEditor } from "../../context/EditorContext";
import { useTerminal } from "../../context/TerminalContext";
import { updateFile } from "../../services/fileApi";
import { runCode } from "../../services/runCodeApi";

interface Snippet {
  label: string;
  insertText: string;
  detail?: string;
}

const CPP_SNIPPETS: Snippet[] = [
  { label: "for", insertText: "for (int ${1:i} = 0; ${1:i} < ${2:n}; ${1:i}++) {\n\t${0}\n}", detail: "for loop" },
  { label: "forr", insertText: "for (int ${1:i} = ${2:n} - 1; ${1:i} >= 0; ${1:i}--) {\n\t${0}\n}", detail: "reverse for loop" },
  { label: "foreach", insertText: "for (auto& ${1:x} : ${2:container}) {\n\t${0}\n}", detail: "range-based for" },
  { label: "while", insertText: "while (${1:condition}) {\n\t${0}\n}", detail: "while loop" },
  { label: "if", insertText: "if (${1:condition}) {\n\t${0}\n}", detail: "if statement" },
  { label: "main", insertText: "int main() {\n\t${0}\n\treturn 0;\n}", detail: "main function" },
  { label: "include", insertText: "#include <${1:iostream}>", detail: "include directive" },
  { label: "bits", insertText: "#include <bits/stdc++.h>\nusing namespace std;", detail: "competitive programming header" },
  { label: "class", insertText: "class ${1:Name} {\npublic:\n\t${0}\n};", detail: "class definition" },
  { label: "struct", insertText: "struct ${1:Name} {\n\t${0}\n};", detail: "struct definition" },
  { label: "fastio", insertText: "ios_base::sync_with_stdio(false);\ncin.tie(NULL);", detail: "fast I/O setup" },
  { label: "cpsetup", insertText: "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n\tios_base::sync_with_stdio(false);\n\tcin.tie(NULL);\n\n\t${0}\n\n\treturn 0;\n}", detail: "full CP template" },
  { label: "tc", insertText: "int t;\ncin >> t;\nwhile (t--) {\n\t${0}\n}", detail: "test case loop" },
  { label: "cout", insertText: 'cout << ${1:value} << endl;', detail: "print to stdout" },
  { label: "cin", insertText: "cin >> ${1:variable};", detail: "read from stdin" },
  { label: "vector", insertText: "vector<${1:int}> ${2:name};", detail: "vector declaration" },
  { label: "vector2d", insertText: "vector<vector<${1:int}>> ${2:name}(${3:rows}, vector<${1:int}>(${4:cols}));", detail: "2D vector" },
  { label: "map", insertText: "map<${1:int}, ${2:int}> ${3:name};", detail: "map declaration" },
  { label: "unordered_map", insertText: "unordered_map<${1:int}, ${2:int}> ${3:name};", detail: "unordered_map declaration" },
  { label: "set", insertText: "set<${1:int}> ${2:name};", detail: "set declaration" },
  { label: "unordered_set", insertText: "unordered_set<${1:int}> ${2:name};", detail: "unordered_set declaration" },
  { label: "pair", insertText: "pair<${1:int}, ${2:int}> ${3:name};", detail: "pair declaration" },
  { label: "priority_queue", insertText: "priority_queue<${1:int}> ${2:name};", detail: "max-heap priority queue" },
  { label: "priority_queue_min", insertText: "priority_queue<${1:int}, vector<${1:int}>, greater<${1:int}>> ${2:name};", detail: "min-heap priority queue" },
];

const CPP_KEYWORDS = [
  "int", "float", "double", "char", "bool", "void", "long", "short", "unsigned",
  "signed", "wchar_t", "size_t", "class", "struct", "public", "private",
  "protected", "virtual", "override", "const", "static", "return", "break",
  "continue", "else", "switch", "case", "default", "namespace", "using",
  "std", "auto", "template", "typename", "new", "delete", "nullptr",
  "explicit", "friend", "operator", "enum", "typedef", "constexpr", "inline",
  "mutable", "throw", "try", "catch", "vector", "array", "list", "deque",
  "stack", "queue", "priority_queue", "map", "unordered_map", "multimap",
  "unordered_multimap", "set", "unordered_set", "multiset", "unordered_multiset",
  "pair", "tuple", "bitset", "string", "begin", "end", "rbegin", "rend",
  "cbegin", "cend", "size", "empty", "clear", "push_back", "pop_back",
  "push_front", "pop_front", "push", "pop", "top", "front", "back", "insert",
  "erase", "find", "count", "at", "resize", "reserve", "emplace",
  "emplace_back", "capacity", "sort", "stable_sort", "reverse", "unique",
  "lower_bound", "upper_bound", "binary_search", "next_permutation",
  "prev_permutation", "max_element", "min_element", "count_if", "find_if",
  "fill", "swap", "rotate", "shuffle", "partition", "nth_element", "distance",
  "advance", "iota", "accumulate", "gcd", "lcm", "__gcd", "max", "min",
  "abs", "pow", "sqrt", "ceil", "floor", "round", "log", "log2", "exp",
  "INT_MAX", "INT_MIN", "LLONG_MAX", "LLONG_MIN", "LONG_MAX", "LONG_MIN",
  "UINT_MAX", "SIZE_MAX", "cin", "cout", "cerr", "endl", "getline",
  "stringstream", "istringstream", "ostringstream", "ll", "ull", "ld",
  "vi", "vll", "pii", "pll",
];

const PYTHON_SNIPPETS: Snippet[] = [
  { label: "for", insertText: "for ${1:item} in ${2:iterable}:\n\t${0}", detail: "for loop" },
  { label: "while", insertText: "while ${1:condition}:\n\t${0}", detail: "while loop" },
  { label: "if", insertText: "if ${1:condition}:\n\t${0}", detail: "if statement" },
  { label: "def", insertText: "def ${1:name}(${2:args}):\n\t${0}", detail: "function definition" },
  { label: "class", insertText: "class ${1:Name}:\n\tdef __init__(self${2:, args}):\n\t\t${0}", detail: "class definition" },
  { label: "main", insertText: 'if __name__ == "__main__":\n\t${0}', detail: "main guard" },
  { label: "try", insertText: "try:\n\t${1}\nexcept ${2:Exception} as e:\n\t${0}", detail: "try/except" },
  { label: "print", insertText: "print(${1:value})", detail: "print statement" },
];

const PYTHON_KEYWORDS = [
  "def", "class", "return", "elif", "else", "break", "continue", "import",
  "from", "as", "with", "try", "except", "finally", "raise", "lambda",
  "print", "len", "range", "list", "dict", "set", "tuple", "str", "int",
  "float", "bool", "True", "False", "None", "self", "append", "extend",
  "sorted", "enumerate", "zip", "map", "filter", "sum", "max", "min",
  "abs", "round", "input", "open", "join", "split", "strip", "format",
];

// ✅ Register language configuration for both languages
function registerLanguageConfig(monaco: Monaco) {
  const config = {
    autoClosingPairs: [
      { open: "{", close: "}" },
      { open: "[", close: "]" },
      { open: "(", close: ")" },
      { open: '"', close: '"' },
      { open: "'", close: "'" },
    ],
    surroundingPairs: [
      { open: "{", close: "}" },
      { open: "[", close: "]" },
      { open: "(", close: ")" },
      { open: '"', close: '"' },
      { open: "'", close: "'" },
    ],
  };

  monaco.languages.setLanguageConfiguration("cpp", config);
  monaco.languages.setLanguageConfiguration("python", config);
}

// ✅ Register suggestions
let providersRegistered = false;

function registerSuggestions(monaco: Monaco) {
  if (providersRegistered) return;
  providersRegistered = true;

  function buildSuggestions(
    monacoInstance: Monaco,
    keywords: string[],
    snippets: Snippet[]
  ) {
    return (model: any, position: any) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const keywordSuggestions = keywords.map((kw) => ({
        label: kw,
        kind: monacoInstance.languages.CompletionItemKind.Keyword,
        insertText: kw,
        range,
      }));

      const snippetSuggestions = snippets.map((s) => ({
        label: s.label,
        kind: monacoInstance.languages.CompletionItemKind.Snippet,
        insertText: s.insertText,
        insertTextRules:
          monacoInstance.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        detail: s.detail,
        range,
      }));

      return { suggestions: [...snippetSuggestions, ...keywordSuggestions] };
    };
  }

  monaco.languages.registerCompletionItemProvider("cpp", {
    provideCompletionItems: buildSuggestions(monaco, CPP_KEYWORDS, CPP_SNIPPETS),
  });

  monaco.languages.registerCompletionItemProvider("python", {
    provideCompletionItems: buildSuggestions(monaco, PYTHON_KEYWORDS, PYTHON_SNIPPETS),
  });
}

const CodeEditor = () => {
  const { activeFile, updateContent } = useEditor();
  const { writeOutput } = useTerminal();
  const editorRef = useRef<any>(null);

  const [suggestionsEnabled, setSuggestionsEnabled] = useState(() => {
    const stored = localStorage.getItem("suggestionsEnabled");
    return stored !== "false";
  });

  useEffect(() => {
    localStorage.setItem("suggestionsEnabled", String(suggestionsEnabled));
  }, [suggestionsEnabled]);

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

  async function handleRun() {
    if (!activeFile) return;

    writeOutput(
      `\r\n\x1b[90m$ Running ${activeFile.name}.${activeFile.extension}...\x1b[0m\r\n`
    );

    try {
      const result = await runCode(
        activeFile.name,
        activeFile.extension,
        activeFile.content
      );

      if (result.stdout) {
        writeOutput(result.stdout.replace(/\n/g, "\r\n"));
      }
      if (result.stderr) {
        writeOutput(`\x1b[31m${result.stderr.replace(/\n/g, "\r\n")}\x1b[0m`);
      }

      writeOutput(`\r\n\x1b[90m$ Exited with code ${result.exitCode}\x1b[0m\r\n`);
    } catch (err) {
      writeOutput(`\r\n\x1b[31mFailed to run: ${err}\x1b[0m\r\n`);
    }
  }

  const canRun =
    activeFile &&
    ["cpp", "cc", "cxx", "py"].includes(activeFile.extension.toLowerCase());

  // ✅ Handle editor mounted
  const handleEditorDidMount = (editor: any, monaco: Monaco) => {
    editorRef.current = editor;

    // Register config and suggestions
    registerLanguageConfig(monaco);
    registerSuggestions(monaco);

    // ✅ Force update the editor options
    editor.updateOptions({
      autoClosingBrackets: "always",
      autoClosingQuotes: "always",
      autoSurround: "languageDefined",
    });
  };

  // ✅ Get the editor language based on file extension
  const getEditorLanguage = () => {
    if (!activeFile) return "plaintext";
    const ext = activeFile.extension.toLowerCase();
    if (["cpp", "cc", "cxx", "c"].includes(ext)) return "cpp";
    if (["py", "python"].includes(ext)) return "python";
    return "plaintext";
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-zinc-700 bg-[#252526]">
        <Tabs />

        <div className="flex shrink-0 items-center gap-1 pr-2">
          <button
            onClick={() => setSuggestionsEnabled((prev) => !prev)}
            title={
              suggestionsEnabled
                ? "Disable autocomplete"
                : "Enable autocomplete"
            }
            className={`flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium transition hover:bg-zinc-800 ${
              suggestionsEnabled ? "text-blue-400" : "text-zinc-600"
            }`}
          >
            <Sparkles size={14} />
          </button>

          <button
            onClick={handleRun}
            disabled={!canRun}
            title={canRun ? "Run" : "Unsupported file type"}
            className="flex items-center gap-1.5 rounded px-3 py-1.5 text-sm font-medium text-green-400 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:text-zinc-600"
          >
            <Play size={14} /> Run
          </button>
        </div>
      </div>

      <div className="flex-1">
        <Editor
          height="100%"
          theme="vs-dark"
          language={getEditorLanguage()}
          value={activeFile?.content ?? ""}
          onMount={handleEditorDidMount}
          onChange={(value) =>
            activeFile && updateContent(activeFile.id, value ?? "")
          }
          options={{
            automaticLayout: true,
            fontSize: 14,
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            quickSuggestions: suggestionsEnabled,
            suggestOnTriggerCharacters: suggestionsEnabled,
            autoClosingBrackets: "always",
            autoClosingQuotes: "always",
            autoSurround: "languageDefined",
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;