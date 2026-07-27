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