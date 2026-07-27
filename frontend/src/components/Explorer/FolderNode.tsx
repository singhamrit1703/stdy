import { useState } from "react";
import { FaChevronDown, FaChevronRight, FaFolder } from "react-icons/fa";
import type { ExplorerFolder } from "../../types/explorer";
import FileNode from "./FileNode";

interface Props {
  folder: ExplorerFolder;
  level: number;
}

const FolderNode = ({
  folder,
  level,
}: Props) => {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <div
        onClick={() => setOpen(!open)}
        className="flex cursor-pointer items-center gap-2 py-1 hover:bg-neutral-700"
        style={{
          paddingLeft: `${level * 18 + 8}px`,
        }}
      >
        {open ? (
          <FaChevronDown size={12} />
        ) : (
          <FaChevronRight size={12} />
        )}

        <FaFolder />

        <span>{folder.name}</span>
      </div>

      {open && (
        <>
          {folder.children.folders.map((child) => (
            <FolderNode
              key={child.id}
              folder={child}
              level={level + 1}
            />
          ))}

          {folder.children.files.map((file) => (
            <FileNode
              key={file.id}
              file={file}
              level={level + 1}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default FolderNode;