import { X } from "lucide-react";
import { useEditor } from "../../context/EditorContext";

const Tabs = () => {
  const { openFiles, activeFile, setActiveFile, closeFile } = useEditor();

  if (openFiles.length === 0) {
    return (
      <div className="flex h-10 items-center border-b border-zinc-700 bg-[#252526] px-4 text-sm text-zinc-400">
        No file open
      </div>
    );
  }

  return (
    <div className="flex h-10 flex-1 overflow-x-auto border-b border-zinc-700 bg-[#252526]">
      {openFiles.map((file) => (
        <div
          key={file.id}
          className={`group flex shrink-0 items-center gap-2 border-r border-zinc-700 px-3 text-sm ${
            activeFile?.id === file.id
              ? "bg-[#1e1e1e] text-white"
              : "bg-[#2d2d2d] text-zinc-400"
          }`}
        >
          <button
            onClick={() => setActiveFile(file)}
            className="py-2"
          >
            {file.name}.{file.extension}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              closeFile(file.id);
            }}
            className="rounded p-0.5 opacity-0 transition hover:bg-zinc-700 group-hover:opacity-100"
          >
            <X size={12} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Tabs;