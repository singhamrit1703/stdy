import {
  createContext,
  useContext,
  useState,
} from "react";

interface OpenFile {
  id: string;
  name: string;
  extension: string;
  content: string;
}

interface EditorContextType {
  openFiles: OpenFile[];
  activeFile: OpenFile | null;

  openFile: (file: OpenFile) => void;

  setActiveFile: (file: OpenFile) => void;

  updateContent: (
    id: string,
    content: string
  ) => void;

  closeFile: (id: string) => void; // ✅ NEW
}

const EditorContext =
  createContext<EditorContextType | null>(
    null
  );

export const EditorProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [openFiles, setOpenFiles] =
    useState<OpenFile[]>([]);

  const [activeFile, setActiveFile] =
    useState<OpenFile | null>(null);

  // ✅ FIXED: Dedup check inside functional updater
  const openFile = (file: OpenFile) => {
    setOpenFiles((prev) => {
      const exists = prev.find((f) => f.id === file.id);
      if (exists) return prev;
      return [...prev, file];
    });
    setActiveFile(file);
  };

  // ✅ NEW: Close a file by ID
  const closeFile = (id: string) => {
    setOpenFiles((prev) => {
      const filtered = prev.filter((f) => f.id !== id);

      // If we closed the active file, activate the next available one
      setActiveFile((current) => {
        if (current?.id !== id) return current;
        return filtered.length > 0 ? filtered[filtered.length - 1] : null;
      });

      return filtered;
    });
  };

  const updateContent = (
    id: string,
    content: string
  ) => {
    setOpenFiles((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              content,
            }
          : f
      )
    );

    if (activeFile?.id === id) {
      setActiveFile({
        ...activeFile,
        content,
      });
    }
  };

  return (
    <EditorContext.Provider
      value={{
        openFiles,
        activeFile,
        openFile,
        setActiveFile,
        updateContent,
        closeFile, // ✅ NEW
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context =
    useContext(EditorContext);

  if (!context) {
    throw new Error(
      "useEditor must be used inside EditorProvider"
    );
  }

  return context;
};