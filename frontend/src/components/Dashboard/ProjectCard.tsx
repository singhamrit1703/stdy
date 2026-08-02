import { useState, useRef, useEffect } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import type { Project } from "../../types/project";

interface Props {
  project: Project;
  onClick: () => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

const ProjectCard = ({ project, onClick, onRename, onDelete }: Props) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [nameValue, setNameValue] = useState(project.name);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  function submitRename() {
    const trimmed = nameValue.trim();
    if (trimmed && trimmed !== project.name) {
      onRename(project.id, trimmed);
    } else {
      setNameValue(project.name);
    }
    setRenaming(false);
  }

  return (
    <div
      onClick={() => !renaming && onClick()}
      className="group relative cursor-pointer rounded-lg border p-5 transition hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        {renaming ? (
          <input
            autoFocus
            value={nameValue}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => setNameValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") submitRename();
              if (e.key === "Escape") {
                setNameValue(project.name);
                setRenaming(false);
              }
            }}
            onBlur={submitRename}
            className="w-full rounded border border-blue-500 bg-transparent px-1 text-xl font-semibold outline-none"
          />
        ) : (
          <h2 className="text-xl font-semibold">{project.name}</h2>
        )}

        <div className="relative shrink-0" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className="rounded p-1 opacity-0 transition hover:bg-zinc-800 group-hover:opacity-100"
          >
            <MoreHorizontal size={18} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-10 mt-1 w-40 rounded-lg border border-zinc-700 bg-zinc-900 py-1 shadow-xl">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
                  setRenaming(true);
                }}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-zinc-300 hover:bg-zinc-800"
              >
                <Pencil size={14} /> Rename
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
                  if (confirm(`Delete project "${project.name}"? This cannot be undone.`)) {
                    onDelete(project.id);
                  }
                }}
                className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-red-400 hover:bg-zinc-800"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="mt-2 text-sm text-gray-500">{project.description}</p>
    </div>
  );
};

export default ProjectCard;