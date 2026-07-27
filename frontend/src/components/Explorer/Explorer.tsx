import { useEffect, useState } from "react";

import api from "../../services/editorApi";

import type { ExplorerFolder } from "../../types/explorer";

import FolderNode from "./FolderNode";

interface Props {
  projectId: string;
}

const Explorer = ({
  projectId,
}: Props) => {
  const [tree, setTree] = useState<
    ExplorerFolder[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    async function loadTree() {
      try {
        const token =
          localStorage.getItem("token");

        const res = await api.get(
          `/projects/${projectId}/tree`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTree(res.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadTree();
  }, [projectId]);

  if (loading) {
    return (
      <div className="p-4 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto bg-[#1e1e1e] text-white">
      <div className="border-b border-zinc-700 p-3 font-semibold">
        Explorer
      </div>

      {tree.map((folder) => (
        <FolderNode
          key={folder.id}
          folder={folder}
          level={0}
        />
      ))}
    </div>
  );
};

export default Explorer;