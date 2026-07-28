import api from "../api/axios";

export const createFolder = async (
  projectId: string,
  data: {
    name: string;
    parentId?: string | null;
  }
) => {
  const response = await api.post(
    `/projects/${projectId}/folders`,
    data
  );

  return response.data.data;
};

export const renameFolder = async (
  id: string,
  data: {
    name: string;
  }
) => {
  const response = await api.patch(
    `/folders/${id}`,
    data
  );

  return response.data.data;
};

export const deleteFolder = async (
  id: string
) => {
  const response = await api.delete(
    `/folders/${id}`
  );

  return response.data.data;
};