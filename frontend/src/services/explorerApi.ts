import api from "./editorApi";

const getHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const createFolder = async (
  projectId: string,
  parentId: string | null,
  name: string
) => {
  const res = await api.post(
    `/projects/${projectId}/folders`,
    {
      name,
      parentId,
    },
    getHeaders()
  );

  return res.data.data;
};

export const renameFolder = async (
  id: string,
  name: string
) => {
  const res = await api.patch(
    `/folders/${id}`,
    {
      name,
    },
    getHeaders()
  );

  return res.data.data;
};

export const moveFolder = async (
  id: string,
  parentId: string | null
) => {
  const res = await api.patch(
    `/folders/${id}`,
    {
      parentId,
    },
    getHeaders()
  );

  return res.data.data;
};

export const deleteFolder = async (
  id: string
) => {
  const res = await api.delete(
    `/folders/${id}`,
    getHeaders()
  );

  return res.data.data;
};

export const createFile = async (
  folderId: string,
  name: string,
  extension = "txt"
) => {
  const res = await api.post(
    `/folders/${folderId}/files`,
    {
      name,
      extension,
      content: "",
    },
    getHeaders()
  );

  return res.data.data;
};

export const renameFile = async (
  id: string,
  name: string
) => {
  const res = await api.patch(
    `/files/${id}`,
    {
      name,
    },
    getHeaders()
  );

  return res.data.data;
};

export const moveFile = async (
  id: string,
  folderId: string
) => {
  const res = await api.patch(
    `/files/${id}`,
    {
      folderId,
    },
    getHeaders()
  );

  return res.data.data;
};

export const deleteFile = async (
  id: string
) => {
  const res = await api.delete(
    `/files/${id}`,
    getHeaders()
  );

  return res.data.data;
};