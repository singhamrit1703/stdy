import { FaFileCode } from "react-icons/fa";

import type { ExplorerFile } from "../../types/explorer";

import { getFile } from "../../services/fileApi";

import { useEditor } from "../../context/EditorContext";

interface Props {
  file: ExplorerFile;
  level: number;
}

const FileNode = ({
  file,
  level,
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
      className="flex cursor-pointer items-center gap-2 py-1 hover:bg-neutral-700"
      style={{
        paddingLeft: `${level * 18 + 26}px`,
      }}
    >
      <FaFileCode />

      <span>
        {file.name}.{file.extension}
      </span>
    </div>
  );
};

export default FileNode;