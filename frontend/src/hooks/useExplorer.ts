import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  createFile,
  createFolder,
  renameFile,
  renameFolder,
  deleteFile,
  deleteFolder,
  moveFile,
  moveFolder,
} from "../services/explorerApi";

export const useExplorer = (projectId: string) => {
  const queryClient = useQueryClient();

  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: ["tree", projectId],
    });

  const createFileMutation = useMutation({
    mutationFn: ({
      folderId,
      name,
    }: {
      folderId: string;
      name: string;
    }) => createFile(folderId, name),

    onSuccess: refresh,
  });

  const createFolderMutation = useMutation({
    mutationFn: ({
      parentId,
      name,
    }: {
      parentId: string | null;
      name: string;
    }) =>
      createFolder(
        projectId,
        parentId,
        name
      ),

    onSuccess: refresh,
  });

  const renameFileMutation = useMutation({
    mutationFn: ({
      id,
      name,
    }: {
      id: string;
      name: string;
    }) => renameFile(id, name),

    onSuccess: refresh,
  });

  const renameFolderMutation = useMutation({
    mutationFn: ({
      id,
      name,
    }: {
      id: string;
      name: string;
    }) => renameFolder(id, name),

    onSuccess: refresh,
  });

  const moveFileMutation = useMutation({
    mutationFn: ({
      id,
      folderId,
    }: {
      id: string;
      folderId: string;
    }) => moveFile(id, folderId),

    onSuccess: refresh,
  });

  const moveFolderMutation = useMutation({
    mutationFn: ({
      id,
      parentId,
    }: {
      id: string;
      parentId: string | null;
    }) => moveFolder(id, parentId),

    onSuccess: refresh,
  });

  const deleteFileMutation = useMutation({
    mutationFn: (id: string) =>
      deleteFile(id),

    onSuccess: refresh,
  });

  const deleteFolderMutation = useMutation({
    mutationFn: (id: string) =>
      deleteFolder(id),

    onSuccess: refresh,
  });

  return {
    createFile:
      createFileMutation.mutate,

    createFolder:
      createFolderMutation.mutate,

    renameFile:
      renameFileMutation.mutate,

    renameFolder:
      renameFolderMutation.mutate,

    moveFile:
      moveFileMutation.mutate,

    moveFolder:
      moveFolderMutation.mutate,

    deleteFile:
      deleteFileMutation.mutate,

    deleteFolder:
      deleteFolderMutation.mutate,
  };
};