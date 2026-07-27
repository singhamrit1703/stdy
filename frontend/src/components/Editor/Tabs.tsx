import { useEditor } from "../../context/EditorContext";

const Tabs = () => {
  const {
    openFiles,
    activeFile,
    setActiveFile,
  } = useEditor();

  if (openFiles.length === 0) {
    return (
      <div className="flex h-10 items-center border-b border-zinc-700 bg-[#252526] px-4 text-sm text-zinc-400">
        No file open
      </div>
    );
  }

  return (
    <div className="flex h-10 border-b border-zinc-700 bg-[#252526]">
      {openFiles.map((file) => (
        <button
          key={file.id}
          onClick={() => setActiveFile(file)}
          className={`border-r border-zinc-700 px-4 text-sm ${
            activeFile?.id === file.id
              ? "bg-[#1e1e1e] text-white"
              : "bg-[#2d2d2d] text-zinc-400"
          }`}
        >
          {file.name}.{file.extension}
        </button>
      ))}
    </div>
  );
};

export default Tabs;