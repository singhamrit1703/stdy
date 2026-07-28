import {
  FaFileCode,
  FaThumbtack,
  FaStar,
} from "react-icons/fa";

import type {
  ExplorerFile,
  ContextMenuState,
} from "../../types/explorer";

import { getFile } from "../../services/fileApi";
import { useEditor } from "../../context/EditorContext";

interface Props {
  file: ExplorerFile;
  level: number;
  setContextMenu: React.Dispatch<
    React.SetStateAction<ContextMenuState | null>
  >;
}

const FileNode = ({
  file,
  level,
  setContextMenu,
}: Props) => {
  const { openFile } = useEditor();

  const handleClick = async () => {
    try {
      const data = await getFile(file.id);

      openFile({
        id: data.id,
        name: data.name,
        extension: data.extension,
        content: data.content,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      onClick={handleClick}
      onContextMenu={(e) => {
        e.preventDefault();

        setContextMenu({
          visible: true,
          x: e.clientX,
          y: e.clientY,
          id: file.id,
          name: `${file.name}.${file.extension}`,
          type: "file",
        });
      }}
      className="flex cursor-pointer items-center justify-between py-1 hover:bg-neutral-700"
      style={{
        paddingLeft: `${level * 18 + 26}px`,
        paddingRight: "8px",
      }}
    >
      <div className="flex items-center gap-2 overflow-hidden">
        <FaFileCode className="text-blue-300 flex-shrink-0" />

        <span className="truncate">
          {file.name}.{file.extension}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {file.isPinned && (
          <FaThumbtack
            size={10}
            className="text-yellow-400"
          />
        )}

        {file.isFavorite && (
          <FaStar
            size={10}
            className="text-yellow-400"
          />
        )}
      </div>
    </div>
  );
};

export default FileNode;