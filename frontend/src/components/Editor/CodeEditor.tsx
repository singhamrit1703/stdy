import { useEffect } from "react";
import Editor from "@monaco-editor/react";

import Tabs from "./Tabs";

import { useEditor } from "../../context/EditorContext";

import { updateFile } from "../../services/fileApi";

const CodeEditor = () => {
  const {
    activeFile,
    updateContent,
  } = useEditor();

  useEffect(() => {
    if (!activeFile) return;

    const timer = setTimeout(() => {
      updateFile(
        activeFile.id,
        activeFile.content
      ).catch(console.error);
    }, 1000);

    return () => clearTimeout(timer);
  }, [activeFile]);

  useEffect(() => {
    const save = async (
      e: KeyboardEvent
    ) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key === "s"
      ) {
        e.preventDefault();

        if (!activeFile) return;

        await updateFile(
          activeFile.id,
          activeFile.content
        );
      }
    };

    window.addEventListener(
      "keydown",
      save
    );

    return () =>
      window.removeEventListener(
        "keydown",
        save
      );
  }, [activeFile]);

  return (
    <div className="flex h-full flex-col">
      <Tabs />

      <div className="flex-1">
        <Editor
          height="100%"
          theme="vs-dark"
          language={
            activeFile?.extension.toLowerCase() ??
            "plaintext"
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