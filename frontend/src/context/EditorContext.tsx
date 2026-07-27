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

  const openFile = (file: OpenFile) => {
    const exists = openFiles.find(
      (f) => f.id === file.id
    );

    if (!exists) {
      setOpenFiles((prev) => [...prev, file]);
    }

    setActiveFile(file);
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