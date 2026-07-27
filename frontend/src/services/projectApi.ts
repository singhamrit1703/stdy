import api from "./editorApi";
import type { Project } from "../types/project";

export const getProjects = async (): Promise<Project[]> => {
  const token = localStorage.getItem("token");

  const res = await api.get("/projects", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.data;
};

export const createProject = async (
  name: string,
  description: string
) => {
  const token = localStorage.getItem("token");

  const res = await api.post(
    "/projects",
    {
      name,
      description,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data.data;
};