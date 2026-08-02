import api from "../api/axios";
import type { Project } from "../types/project";

export const getProjects = async (): Promise<Project[]> => {
  const res = await api.get("/projects");
  return res.data.data;
};

export const createProject = async (
  name: string,
  description: string
) => {
  const res = await api.post("/projects", {
    name,
    description,
  });

  return res.data.data;
};

export const getProject = async (id: string): Promise<Project> => {
  const res = await api.get(`/projects/${id}`);
  return res.data.data;
};

export const updateProject = async (
  id: string,
  data: { name?: string; description?: string }
) => {
  const res = await api.patch(`/projects/${id}`, data);
  return res.data.data;
};

export const deleteProject = async (id: string) => {
  const res = await api.delete(`/projects/${id}`);
  return res.data.data;
};