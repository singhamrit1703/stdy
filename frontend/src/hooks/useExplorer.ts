import { useCallback, useEffect, useState } from "react";
import { getProjectTree } from "../services/explorerApi";
import type { TreeFolder } from "../services/explorerApi";
import { createFolder, renameFolder, deleteFolder } from "../services/folderApi";
import { createFile, renameFile, deleteFile } from "../services/fileApi";

export function useExplorer(projectId: string | null) {
  const [tree, setTree] = useState<TreeFolder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [openFolders, setOpenFolders] = useState<Set<string>>(new Set());

  const refresh = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getProjectTree(projectId);
      setTree(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "Failed to load project files"
      );
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  function toggleFolder(folderId: string) {
    setOpenFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  }

  function selectFile(fileId: string) {
    setSelectedFileId(fileId);
  }

  async function addFolder(parentId: string | null, name: string) {
    if (!projectId) return;
    await createFolder(projectId, { name, parentId });
    await refresh();
  }

  async function addFile(
    folderId: string,
    name: string,
    extension: string
  ) {
    await createFile(folderId, { name, extension });
    await refresh();
  }

  async function removeFolder(folderId: string) {
    await deleteFolder(folderId);
    await refresh();
  }

  async function removeFile(fileId: string) {
    await deleteFile(fileId);
    await refresh();
  }

  async function updateFolderName(folderId: string, name: string) {
    await renameFolder(folderId, name);
    await refresh();
  }

  async function updateFileName(fileId: string, name: string) {
    await renameFile(fileId, name);
    await refresh();
  }

  return {
    tree,
    loading,
    error,
    refresh,
    openFolders,
    toggleFolder,
    selectedFileId,
    selectFile,
    addFolder,
    addFile,
    removeFolder,
    removeFile,
    updateFolderName,
    updateFileName,
  };
}