import api from "../api/axios";

export const createFolder = async (
  projectId: string,
  data: { name: string; type?: "NORMAL" | "DAY"; parentId?: string | null }
) => {
  const res = await api.post(`/projects/${projectId}/folders`, data);
  return res.data;
};

export const renameFolder = async (folderId: string, name: string) => {
  const res = await api.patch(`/folders/${folderId}`, { name });
  return res.data;
};

export const deleteFolder = async (folderId: string) => {
  const res = await api.delete(`/folders/${folderId}`);
  return res.data;
};