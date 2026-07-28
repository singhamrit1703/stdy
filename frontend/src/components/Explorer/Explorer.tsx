import { useEffect, useState } from "react";

import api from "../../services/editorApi";

import {
  createFile,
  createFolder,
  renameFile,
  renameFolder,
  deleteFile,
  deleteFolder,
} from "../../services/explorerApi";

import type {
  ExplorerFolder,
  ContextMenuState,
} from "../../types/explorer";

import FolderNode from "./FolderNode";
import ContextMenu from "./ContextMenu";
import CreateItemModal from "./CreateItemModal";
import RenameModal from "./RenameModal";
import DeleteModal from "./DeleteModal";

interface Props {
  projectId: string;
}

const Explorer = ({ projectId }: Props) => {
  const [tree, setTree] = useState<ExplorerFolder[]>([]);
  const [loading, setLoading] = useState(true);

  const [contextMenu, setContextMenu] =
    useState<ContextMenuState | null>(null);

  const [createFileOpen, setCreateFileOpen] =
    useState(false);

  const [createFolderOpen, setCreateFolderOpen] =
    useState(false);

  const [renameOpen, setRenameOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const loadTree = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await api.get(
        `/projects/${projectId}/tree`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTree(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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
    <>
      <div className="h-full overflow-auto bg-[#1e1e1e] text-white">
        <div className="border-b border-zinc-700 p-3 font-semibold">
          Explorer
        </div>

        {tree.map((folder) => (
          <FolderNode
            key={folder.id}
            folder={folder}
            level={0}
            setContextMenu={setContextMenu}
          />
        ))}
      </div>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          isFolder={contextMenu.type === "folder"}
          isDayFolder={false}
          onNewFile={() => setCreateFileOpen(true)}
          onNewFolder={() => setCreateFolderOpen(true)}
          onRename={() => setRenameOpen(true)}
          onDelete={() => setDeleteOpen(true)}
          onClose={() => setContextMenu(null)}
        />
      )}

      <CreateItemModal
        open={createFileOpen}
        title="New File"
        placeholder="Enter file name"
        onClose={() => {
          setCreateFileOpen(false);
          setContextMenu(null);
        }}
        onSubmit={async (name) => {
          if (!contextMenu) return;

          try {
            await createFile(contextMenu.id, name);
            await loadTree();
          } catch (err) {
            console.error(err);
          }

          setCreateFileOpen(false);
          setContextMenu(null);
        }}
      />

      <CreateItemModal
        open={createFolderOpen}
        title="New Folder"
        placeholder="Enter folder name"
        onClose={() => {
          setCreateFolderOpen(false);
          setContextMenu(null);
        }}
        onSubmit={async (name) => {
          if (!contextMenu) return;

          try {
            await createFolder(
              projectId,
              contextMenu.id,
              name
            );

            await loadTree();
          } catch (err) {
            console.error(err);
          }

          setCreateFolderOpen(false);
          setContextMenu(null);
        }}
      />

      <RenameModal
        open={renameOpen}
        initialValue={contextMenu?.name ?? ""}
        onClose={() => {
          setRenameOpen(false);
          setContextMenu(null);
        }}
        onSubmit={async (name) => {
          if (!contextMenu) return;

          try {
            if (contextMenu.type === "folder") {
              await renameFolder(
                contextMenu.id,
                name
              );
            } else {
              await renameFile(
                contextMenu.id,
                name
              );
            }

            await loadTree();
          } catch (err) {
            console.error(err);
          }

          setRenameOpen(false);
          setContextMenu(null);
        }}
      />

      <DeleteModal
        open={deleteOpen}
        name={contextMenu?.name ?? ""}
        onClose={() => {
          setDeleteOpen(false);
          setContextMenu(null);
        }}
        onDelete={async () => {
          if (!contextMenu) return;

          try {
            if (contextMenu.type === "folder") {
              await deleteFolder(contextMenu.id);
            } else {
              await deleteFile(contextMenu.id);
            }

            await loadTree();
          } catch (err) {
            console.error(err);
          }

          setDeleteOpen(false);
          setContextMenu(null);
        }}
      />
    </>
  );
};

export default Explorer;