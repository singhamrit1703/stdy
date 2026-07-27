import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FilePenLine,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  MoreHorizontal,
  Plus,
  Trash2,
} from "lucide-react";

import { useEffect, useState } from "react";

const initialTree = [
  {
    id: 1,
    name: "Day 1",
    active: true,
    open: false,
    files: [
      {
        id: 11,
        name: "notes.md",
        type: "note",
      },
      {
        id: 12,
        name: "main.cpp",
        type: "code",
      },
      {
        id: 13,
        name: "theory.md",
        type: "note",
      },
    ],
  },
  {
    id: 2,
    name: "Day 2",
    active: false,
    open: false,
    files: [
      {
        id: 21,
        name: "graphs.md",
        type: "note",
      },
    ],
  },
  {
    id: 3,
    name: "Day 3",
    active: false,
    open: false,
    files: [],
  },
];

function FileExplorer() {
  const [folders, setFolders] = useState(initialTree);
  const [selectedFile, setSelectedFile] = useState<number | null>(null);

  useEffect(() => {
    setFolders((prev) =>
      prev.map((folder) => ({
        ...folder,
        open: folder.active,
      }))
    );
  }, []);

  function toggle(id: number) {
    setFolders((prev) =>
      prev.map((folder) =>
        folder.id === id
          ? {
              ...folder,
              open: !folder.open,
            }
          : folder
      )
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-800 p-5">
        <h2 className="text-lg font-semibold text-white">
          Explorer
        </h2>

        <button className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white">
          <Plus size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {folders.map((folder) => (
          <div
            key={folder.id}
            className="mb-2"
          >
            <div className="group">
              <button
                onClick={() => toggle(folder.id)}
                className={`flex w-full items-center justify-between rounded-xl px-2 py-2 transition ${
                  folder.active
                    ? "bg-blue-600/10"
                    : "hover:bg-zinc-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  {folder.open ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}

                  {folder.open ? (
                    <FolderOpen
                      size={18}
                      className="text-yellow-400"
                    />
                  ) : (
                    <Folder
                      size={18}
                      className="text-yellow-400"
                    />
                  )}

                  <span className="font-medium text-white">
                    {folder.name}
                  </span>
                </div>

                <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
                  <button className="rounded p-1 hover:bg-zinc-700">
                    <Plus size={14} />
                  </button>

                  <button className="rounded p-1 hover:bg-zinc-700">
                    <FolderPlus size={14} />
                  </button>

                  <button className="rounded p-1 hover:bg-zinc-700">
                    <MoreHorizontal size={14} />
                  </button>
                </div>
              </button>
            </div>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                folder.open
                  ? "mt-1 max-h-96"
                  : "max-h-0"
              }`}
            >
              <div className="ml-7 space-y-1 border-l border-zinc-800 pl-3">
                {folder.files.map((file) => (
                  <div
                    key={file.id}
                    className="group"
                  >
                    <button
                      onClick={() =>
                        setSelectedFile(file.id)
                      }
                      className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-left transition ${
                        selectedFile === file.id
                          ? "bg-blue-600 text-white"
                          : "text-zinc-300 hover:bg-zinc-800"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {file.type === "code" ? (
                          <FileCode2
                            size={16}
                            className="text-blue-400"
                          />
                        ) : (
                          <FileText
                            size={16}
                            className="text-green-400"
                          />
                        )}

                        <span>{file.name}</span>
                      </div>

                      <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
                        <button className="rounded p-1 hover:bg-zinc-700">
                          <FilePenLine size={13} />
                        </button>

                        <button className="rounded p-1 hover:bg-red-500">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </button>
                  </div>
                ))}

                {folder.files.length === 0 && (
                  <p className="py-2 text-sm text-zinc-500">
                    Empty folder
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FileExplorer;