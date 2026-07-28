import api from "./editorApi";

export const getFile = async (fileId: string) => {
  const token = localStorage.getItem("token");

  const res = await api.get(`/files/${fileId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.data;
};

export const updateFile = async (
  fileId: string,
  content: string
) => {
  const token = localStorage.getItem("token");

  const res = await api.patch(
    `/files/${fileId}`,
    {
      content,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data.data;
};
export const createFile = async (
  folderId: string,
  data: {
    name: string;
    extension?: string;
    content?: string;
  }
) => {
  const response = await api.post(
    `/folders/${folderId}/files`,
    data
  );

  return response.data.data;
};

export const renameFile = async (
  id: string,
  data: {
    name: string;
  }
) => {
  const response = await api.patch(
    `/files/${id}`,
    data
  );

  return response.data.data;
};

export const deleteFile = async (
  id: string
) => {
  const response = await api.delete(
    `/files/${id}`
  );

  return response.data.data;
};