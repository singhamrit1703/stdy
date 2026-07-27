import Editor from "@monaco-editor/react";

import Tabs from "./Tabs";

import { useEditor } from "../../context/EditorContext";

const CodeEditor = () => {
  const {
    activeFile,
    updateContent,
  } = useEditor();

  return (
    <div className="flex h-full flex-col">
      <Tabs />

      <div className="flex-1">
        <Editor
          height="100%"
          theme="vs-dark"
          language={
            activeFile?.extension ?? "typescript"
          }
          value={activeFile?.content ?? ""}
          onChange={(value) =>
            activeFile &&
            updateContent(
              activeFile.id,
              value ?? ""
            )
          }
          options={{
            automaticLayout: true,
            fontSize: 14,
            minimap: {
              enabled: true,
            },
            scrollBeyondLastLine: false,
          }}
        />
      </div>
    </div>
  );
};

export default CodeEditor;