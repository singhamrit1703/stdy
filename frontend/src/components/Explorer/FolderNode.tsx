import { useState } from "react";
import {
  FaChevronDown,
  FaChevronRight,
  FaFolder,
  FaFolderOpen,
} from "react-icons/fa";

import FileNode from "./FileNode";

import type {
  ExplorerFolder,
  ExplorerFile,
  ContextMenuState,
} from "../../types/explorer";

interface Props {
  folder: ExplorerFolder;
  level: number;
  setContextMenu: React.Dispatch<
    React.SetStateAction<ContextMenuState | null>
  >;
}

const FolderNode = ({
  folder,
  level,
  setContextMenu,
}: Props) => {
  const [expanded, setExpanded] =
    useState(true);

  const displayName =
    folder.type === "DAY" &&
    folder.dayNumber !== null
      ? `Day ${folder.dayNumber}`
      : folder.name;

  const folderColor =
    folder.type === "DAY"
      ? "text-blue-400"
      : "text-yellow-400";

  return (
    <>
      <div
        className="flex cursor-pointer select-none items-center gap-2 py-1 hover:bg-neutral-700"
        style={{
          paddingLeft: `${level * 18 + 8}px`,
        }}
        onClick={() =>
          setExpanded((prev) => !prev)
        }
        onContextMenu={(e) => {
          e.preventDefault();

          setContextMenu({
            visible: true,
            x: e.clientX,
            y: e.clientY,
            id: folder.id,
            name: displayName,
            type: "folder",
          });
        }}
      >
        {expanded ? (
          <FaChevronDown size={10} />
        ) : (
          <FaChevronRight size={10} />
        )}

        {expanded ? (
          <FaFolderOpen
            className={folderColor}
          />
        ) : (
          <FaFolder
            className={folderColor}
          />
        )}

        <span>{displayName}</span>
      </div>

      {expanded && (
        <>
          {folder.children.folders.map(
            (child: ExplorerFolder) => (
              <FolderNode
                key={child.id}
                folder={child}
                level={level + 1}
                setContextMenu={
                  setContextMenu
                }
              />
            )
          )}

          {folder.children.files.map(
            (file: ExplorerFile) => (
              <FileNode
                key={file.id}
                file={file}
                level={level + 1}
                setContextMenu={
                  setContextMenu
                }
              />
            )
          )}
        </>
      )}
    </>
  );
};

export default FolderNode;