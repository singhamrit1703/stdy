import api from "../api/axios";

export const createFile = async (
  folderId: string,
  data: { name: string; extension: string; content?: string }
) => {
  const res = await api.post(`/folders/${folderId}/files`, data);
  return res.data;
};

export const renameFile = async (fileId: string, name: string) => {
  const res = await api.patch(`/files/${fileId}`, { name });
  return res.data;
};

export const deleteFile = async (fileId: string) => {
  const res = await api.delete(`/files/${fileId}`);
  return res.data;
};

// ✅ FIXED: Unwrap the response to get just the data
export const getFile = async (fileId: string) => {
  const res = await api.get(`/files/${fileId}`);
  return res.data.data; // ✅ Was res.data — fixed to unwrap
};

export const updateFile = async (
    fileId: string,
    content: string
) => {
    const res = await api.patch(`/files/${fileId}`, {
        content,
    });

    return res.data;
};