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
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom"; 

import { useExplorer } from "../../hooks/useExplorer";
import type { TreeFolder } from "../../services/explorerApi";
import { getProjects } from "../../services/projectApi"; 
import type { Project } from "../../types/project"; 

interface FileExplorerProps {
  projectId: string;
  onOpenFile: (fileId: string) => void;
}

type PendingInput =
  | { kind: "file"; folderId: string }
  | { kind: "folder"; parentId: string | null }
  | null;

// Portal-based dropdown menu - escapes overflow clipping
function PortalDropdown({
  isOpen,
  onClose,
  children,
  anchorRect,
  onMouseEnter,
  onMouseLeave,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  anchorRect: DOMRect | null;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onClose]);

  if (!isOpen || !anchorRect) return null;

  // Clamp both horizontal and vertical
  const DROPDOWN_HEIGHT = 300;
  const DROPDOWN_WIDTH = 192;

  let top = anchorRect.bottom + 4;
  let left = anchorRect.right - DROPDOWN_WIDTH;

  // Clamp left
  left = Math.max(10, Math.min(left, window.innerWidth - DROPDOWN_WIDTH - 10));

  // Clamp top - flip upward if it would overflow
  if (top + DROPDOWN_HEIGHT > window.innerHeight - 10) {
    top = anchorRect.top - DROPDOWN_HEIGHT - 4;
  }
  top = Math.max(10, top);

  return createPortal(
    <div
      ref={ref}
      style={{
        position: "fixed",
        top,
        left,
        zIndex: 9999,
        maxHeight: `${window.innerHeight - 40}px`,
        overflowY: "auto",
      }}
      className="w-48 rounded-lg border border-zinc-700 bg-zinc-900 py-1 shadow-xl"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>,
    document.body
  );
}

function ActionDropdownContent({
  onNewFile,
  onNewFolder,
  onRename,
  onDelete,
  disableRename,
  disableDelete,
  onClose,
}: {
  onNewFile: () => void;
  onNewFolder: () => void;
  onRename: () => void;
  onDelete: () => void;
  disableRename?: boolean;
  disableDelete?: boolean;
  onClose: () => void;
}) {
  return (
    <>
      <button
        onClick={() => {
          onNewFile();
          onClose();
        }}
        className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-zinc-300 hover:bg-zinc-800"
      >
        <Plus size={14} /> New File
      </button>
      <button
        onClick={() => {
          onNewFolder();
          onClose();
        }}
        className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-zinc-300 hover:bg-zinc-800"
      >
        <FolderPlus size={14} /> New Folder
      </button>
      <button
        disabled={disableRename}
        onClick={() => {
          onRename();
          onClose();
        }}
        className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-zinc-300 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <FilePenLine size={14} /> Rename
      </button>
      <button
        disabled={disableDelete}
        onClick={() => {
          onDelete();
          onClose();
        }}
        className="flex w-full items-center gap-2 px-3 py-1.5 text-left text-sm text-red-400 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Trash2 size={14} /> Delete
      </button>
    </>
  );
}

function FileExplorer({ projectId, onOpenFile }: FileExplorerProps) {
  const navigate = useNavigate(); 
  const [projects, setProjects] = useState<Project[]>([]); 
  const [projectMenuOpen, setProjectMenuOpen] = useState(false); 
  const projectMenuRef = useRef<HTMLDivElement>(null);  

  //  Fetch all projects
  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch(console.error);
  }, []);

  //  Click outside handler for project menu
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        projectMenuRef.current &&
        !projectMenuRef.current.contains(e.target as Node)
      ) {
        setProjectMenuOpen(false);
      }
    }
    if (projectMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [projectMenuOpen]);

  const currentProject = projects.find((p) => p.id === projectId); // ✅ ADDED

  const {
    tree,
    loading,
    error,
    openFolders,
    toggleFolder,
    selectedFileId,
    selectFile,
    addFolder,
    addFile,
    removeFolder,
    removeFile,
    updateFileName,
    updateFolderName,
  } = useExplorer(projectId);

  const [pending, setPending] = useState<PendingInput>(null);
  const [inputValue, setInputValue] = useState("");

  const [renamingFileId, setRenamingFileId] = useState<string | null>(null);
  const [renamingFolderId, setRenamingFolderId] = useState<string | null>(
    null
  );
  const [renameValue, setRenameValue] = useState("");

  //Dropdown state for action menu (click only)
  const [dropdownState, setDropdownState] = useState<{
    id: string;
    type: "folder" | "file";
    anchorRect: DOMRect | null;
    isOpen: boolean;
  }>({
    id: "",
    type: "folder",
    anchorRect: null,
    isOpen: false,
  });

  //Hover preview state for folder contents (hover only)
  const [hoverPreview, setHoverPreview] = useState<{
    folderId: string;
    anchorRect: DOMRect;
  } | null>(null);

  const hoverPreviewTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function showHoverPreview(folderId: string, e: React.MouseEvent) {
    if (hoverPreviewTimeout.current) clearTimeout(hoverPreviewTimeout.current);
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPreview({ folderId, anchorRect: rect });
  }

  function hideHoverPreview() {
    hoverPreviewTimeout.current = setTimeout(() => {
      setHoverPreview(null);
    }, 200);
  }

  function cancelHidePreview() {
    if (hoverPreviewTimeout.current) clearTimeout(hoverPreviewTimeout.current);
  }

  function openDropdown(id: string, type: "folder" | "file", rect: DOMRect) {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDropdownState({
      id,
      type,
      anchorRect: rect,
      isOpen: true,
    });
  }

  function closeDropdown() {
    if (hoverPreviewTimeout.current) {
      clearTimeout(hoverPreviewTimeout.current);
      hoverPreviewTimeout.current = null;
    }
    setDropdownState((prev) => ({
      ...prev,
      isOpen: false,
    }));
  }

function startCreateFile(folderId: string) {
  setPending({ kind: "file", folderId });
  setInputValue("");
  // Auto expand the folder so the input is visible
  if (!openFolders.has(folderId)) {
    toggleFolder(folderId);
  }
}

function startCreateFolder(parentId: string | null) {
  setPending({ kind: "folder", parentId });
  setInputValue("");
  // Auto expand the parent folder so the input is visible
  if (parentId && !openFolders.has(parentId)) {
    toggleFolder(parentId);
  }
}

  function cancelInput() {
    setPending(null);
    setInputValue("");
  }

  async function submitInput() {
    if (!pending || !inputValue.trim()) {
      cancelInput();
      return;
    }

    if (pending.kind === "file") {
      const parts = inputValue.split(".");
      const extension = parts.length > 1 ? parts.pop()! : "txt";
      const name = parts.join(".") || inputValue;
      await addFile(pending.folderId, name, extension);
    } else {
      await addFolder(pending.parentId, inputValue);
    }

    cancelInput();
  }

  function startRenameFile(file: { id: string; name: string }) {
    setRenamingFileId(file.id);
    setRenameValue(file.name);
  }

  function startRenameFolder(folder: { id: string; name: string }) {
    setRenamingFolderId(folder.id);
    setRenameValue(folder.name);
  }

  async function submitRenameFile(fileId: string) {
    if (renameValue.trim()) {
      await updateFileName(fileId, renameValue);
    }
    setRenamingFileId(null);
  }

  async function submitRenameFolder(folderId: string) {
    if (renameValue.trim()) {
      await updateFolderName(folderId, renameValue);
    }
    setRenamingFolderId(null);
  }

  function InlineInput() {
    return (
      <div className="flex items-center gap-2 px-2 py-1">
        <input
          autoFocus
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") submitInput();
            if (e.key === "Escape") cancelInput();
          }}
          onBlur={submitInput}
          placeholder={
            pending?.kind === "file" ? "filename.ext" : "Folder name"
          }
          className="w-full rounded border border-blue-500 bg-zinc-800 px-2 py-1 text-sm text-white outline-none"
        />
      </div>
    );
  }

  function renderFolder(folder: TreeFolder) {
    const isOpen = openFolders.has(folder.id);
    const showFolderInputHere =
      pending?.kind === "folder" && pending.parentId === folder.id;
    const showFileInputHere =
      pending?.kind === "file" && pending.folderId === folder.id;
    const isRenamingThisFolder = renamingFolderId === folder.id;
    const isDayFolder = folder.type === "DAY";
    const isDropdownOpen =
      dropdownState.isOpen &&
      dropdownState.id === folder.id &&
      dropdownState.type === "folder";

    const showHoverPreviewHere =
      hoverPreview?.folderId === folder.id && !isOpen;

    return (
      <div key={folder.id} className="relative mb-2">
        <div className="group">
          <div
            onClick={() => {
              if (!isRenamingThisFolder) toggleFolder(folder.id);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (
                (e.key === "Enter" || e.key === " ") &&
                !isRenamingThisFolder
              ) {
                toggleFolder(folder.id);
              }
              if (e.key === "F2" && !isRenamingThisFolder && !isDayFolder) {
                e.preventDefault();
                startRenameFolder(folder);
              }
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2 py-2 transition ${
              isDayFolder ? "bg-blue-600/10" : "hover:bg-zinc-800"
            }`}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {isOpen ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}

              {isOpen ? (
                <FolderOpen size={18} className="text-yellow-400" />
              ) : (
                <Folder size={18} className="text-yellow-400" />
              )}

              {isRenamingThisFolder ? (
                <input
                  autoFocus
                  value={renameValue}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitRenameFolder(folder.id);
                    if (e.key === "Escape") setRenamingFolderId(null);
                  }}
                  onBlur={() => submitRenameFolder(folder.id)}
                  className="min-w-0 flex-1 rounded border border-blue-500 bg-zinc-800 px-1 py-0.5 text-sm text-white outline-none"
                />
              ) : (
                <span
                  className="truncate font-medium text-white"
                  onMouseEnter={(e) => showHoverPreview(folder.id, e)}
                  onMouseLeave={hideHoverPreview}
                >
                  {folder.name}
                </span>
              )}
            </div>

            <div className="relative flex shrink-0 items-center gap-1">
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  startCreateFile(folder.id);
                }}
                title="New file"
                className="cursor-pointer rounded p-1 text-zinc-500 transition hover:bg-zinc-700 hover:text-white"
              >
                <Plus size={14} />
              </span>

              <span
                onClick={(e) => {
                  e.stopPropagation();
                  startCreateFolder(folder.id);
                }}
                title="New folder"
                className="cursor-pointer rounded p-1 text-zinc-500 transition hover:bg-zinc-700 hover:text-white"
              >
                <FolderPlus size={14} />
              </span>

              <span
                onClick={(e) => {
                  e.stopPropagation();
                  if (dropdownState.isOpen && dropdownState.id === folder.id) {
                    closeDropdown();
                  } else {
                    const rect = e.currentTarget.getBoundingClientRect();
                    openDropdown(folder.id, "folder", rect);
                  }
                }}
                title="More actions"
                className="cursor-pointer rounded p-1 text-zinc-500 transition hover:bg-zinc-700 hover:text-white"
              >
                <MoreHorizontal size={14} />
              </span>
            </div>
          </div>
        </div>

        {/* ✅ Hover preview dropdown - shows folder contents on hover */}
        <PortalDropdown
          isOpen={showHoverPreviewHere}
          onClose={() => setHoverPreview(null)}
          anchorRect={showHoverPreviewHere ? hoverPreview.anchorRect : null}
          onMouseEnter={cancelHidePreview}
          onMouseLeave={hideHoverPreview}
        >
          {folder.children.folders.length === 0 &&
          folder.children.files.length === 0 ? (
            <p className="px-3 py-2 text-xs text-zinc-500">Empty folder</p>
          ) : (
            <>
              {folder.children.folders.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-800"
                >
                  <Folder size={14} className="shrink-0 text-yellow-400" />
                  <span className="truncate">{sub.name}</span>
                </div>
              ))}
              {folder.children.files.map((file) => (
                <div
                  key={file.id}
                  onClick={() => {
                    selectFile(file.id);
                    onOpenFile(file.id);
                    setHoverPreview(null);
                  }}
                  className="flex cursor-pointer items-center gap-2 px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-800"
                >
                  {file.extension === "cpp" ||
                  file.extension === "js" ||
                  file.extension === "ts" ? (
                    <FileCode2 size={14} className="shrink-0 text-blue-400" />
                  ) : (
                    <FileText size={14} className="shrink-0 text-green-400" />
                  )}
                  <span className="truncate">{file.name}</span>
                </div>
              ))}
            </>
          )}
        </PortalDropdown>

        {/* ✅ Action dropdown - shows on click (MoreHorizontal button) */}
        <PortalDropdown
          isOpen={isDropdownOpen}
          onClose={closeDropdown}
          anchorRect={dropdownState.anchorRect}
          onMouseEnter={cancelHidePreview}
          onMouseLeave={hideHoverPreview}
        >
          <ActionDropdownContent
            onNewFile={() => startCreateFile(folder.id)}
            onNewFolder={() => startCreateFolder(folder.id)}
            onRename={() => {
              if (isDayFolder) {
                alert("Day folders cannot be renamed");
                return;
              }
              startRenameFolder(folder);
              closeDropdown();
            }}
            onDelete={() => {
              if (isDayFolder) {
                alert("Day folders cannot be deleted");
                return;
              }
              if (confirm(`Delete folder "${folder.name}"?`)) {
                removeFolder(folder.id);
                closeDropdown();
              }
            }}
            disableRename={isDayFolder}
            disableDelete={isDayFolder}
            onClose={closeDropdown}
          />
        </PortalDropdown>

        <div
          className={`overflow-hidden transition-all duration-300 ${
            isOpen ? "mt-1 max-h-[2000px]" : "max-h-0"
          }`}
        >
          <div className="ml-7 space-y-1 border-l border-zinc-800 pl-3">
            {folder.children.folders.map((sub) => renderFolder(sub))}

            {folder.children.files.map((file) => {
              const isRenamingThisFile = renamingFileId === file.id;
              const isFileDropdownOpen =
                dropdownState.isOpen &&
                dropdownState.id === file.id &&
                dropdownState.type === "file";

              return (
                <div key={file.id} className="group">
                  <div
                    onClick={() => {
                      if (!isRenamingThisFile) {
                        selectFile(file.id);
                        onOpenFile(file.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (
                        (e.key === "Enter" || e.key === " ") &&
                        !isRenamingThisFile
                      ) {
                        selectFile(file.id);
                        onOpenFile(file.id);
                      }
                      if (e.key === "F2" && !isRenamingThisFile) {
                        e.preventDefault();
                        startRenameFile(file);
                      }
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-left transition ${
                      selectedFileId === file.id
                        ? "bg-blue-600 text-white"
                        : "text-zinc-300 hover:bg-zinc-800"
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      {file.extension === "cpp" ||
                      file.extension === "js" ||
                      file.extension === "ts" ? (
                        <FileCode2 size={16} className="text-blue-400" />
                      ) : (
                        <FileText size={16} className="text-green-400" />
                      )}

                      {isRenamingThisFile ? (
                        <input
                          autoFocus
                          value={renameValue}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setRenameValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") submitRenameFile(file.id);
                            if (e.key === "Escape") setRenamingFileId(null);
                          }}
                          onBlur={() => submitRenameFile(file.id)}
                          className="min-w-0 flex-1 rounded border border-blue-500 bg-zinc-800 px-1 py-0.5 text-sm text-white outline-none"
                        />
                      ) : (
                        <span className="truncate" title="Rename (F2)">
                          {file.name}
                        </span>
                      )}
                    </div>

                    <div className="relative flex shrink-0 items-center gap-1">
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          if (dropdownState.isOpen && dropdownState.id === file.id) {
                            closeDropdown();
                          } else {
                            const rect = e.currentTarget.getBoundingClientRect();
                            openDropdown(file.id, "file", rect);
                          }
                        }}
                        title="More actions"
                        className="cursor-pointer rounded p-1 text-zinc-500 transition hover:bg-zinc-700 hover:text-white"
                      >
                        <MoreHorizontal size={13} />
                      </span>
                    </div>
                  </div>

                  {/* ✅ Action dropdown for file */}
                  <PortalDropdown
                    isOpen={isFileDropdownOpen}
                    onClose={closeDropdown}
                    anchorRect={dropdownState.anchorRect}
                    onMouseEnter={cancelHidePreview}
                    onMouseLeave={hideHoverPreview}
                  >
                    <ActionDropdownContent
                      onNewFile={() => {}}
                      onNewFolder={() => {}}
                      onRename={() => {
                        startRenameFile(file);
                        closeDropdown();
                      }}
                      onDelete={() => {
                        if (confirm(`Delete file "${file.name}"?`)) {
                          removeFile(file.id);
                          closeDropdown();
                        }
                      }}
                      disableRename={false}
                      disableDelete={false}
                      onClose={closeDropdown}
                    />
                  </PortalDropdown>
                </div>
              );
            })}

            {showFileInputHere && <InlineInput />}
            {showFolderInputHere && <InlineInput />}

            {folder.children.folders.length === 0 &&
              folder.children.files.length === 0 &&
              !showFileInputHere &&
              !showFolderInputHere && (
                <p className="py-2 text-sm text-zinc-500">Empty folder</p>
              )}
          </div>
        </div>
      </div>
    );
  }

  const showRootInput =
    pending?.kind === "folder" && pending.parentId === null;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
      {/* ✅ NEW: Project switcher header */}
      <div className="border-b border-zinc-800 p-5">
        <div className="relative" ref={projectMenuRef}>
          <button
            onClick={() => setProjectMenuOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left transition hover:bg-zinc-800"
          >
            <span className="truncate text-lg font-semibold text-white">
              {currentProject?.name ?? "Explorer"}
            </span>
            <ChevronDown
              size={16}
              className={`shrink-0 text-zinc-400 transition ${
                projectMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {projectMenuOpen && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-64 overflow-y-auto rounded-lg border border-zinc-700 bg-zinc-900 py-1 shadow-xl">
              {projects.length === 0 && (
                <p className="px-3 py-2 text-xs text-zinc-500">No projects</p>
              )}
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => {
                    setProjectMenuOpen(false);
                    if (project.id !== projectId) {
                      navigate(`/workspace/${project.id}`);
                    }
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition hover:bg-zinc-800 ${
                    project.id === projectId
                      ? "text-blue-400"
                      : "text-zinc-300"
                  }`}
                >
                  <span className="truncate">{project.name}</span>
                  {project.id === projectId && (
                    <span className="ml-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Files
          </span>
          <button
            onClick={() => startCreateFolder(null)}
            title="New folder"
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {loading && <p className="text-sm text-zinc-500">Loading...</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}
        {!loading && !error && tree.map((folder) => renderFolder(folder))}
        {!loading && !error && showRootInput && <InlineInput />}
      </div>
    </div>
  );
}

export default FileExplorer;