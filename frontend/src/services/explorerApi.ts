import api from "../api/axios";

export interface TreeFile {
  id: string;
  name: string;
  extension: string;
  content: string;
  folderId: string | null;
  projectId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TreeFolder {
  id: string;
  name: string;
  type: "NORMAL" | "DAY";
  dayNumber: number | null;
  parentId: string | null;
  projectId: string;
  createdAt: string;
  updatedAt: string;
  children: {
    folders: TreeFolder[];
    files: TreeFile[];
  };
}

export const getProjectTree = async (
  projectId: string
): Promise<TreeFolder[]> => {
  const res = await api.get(`/projects/${projectId}/tree`);
  return res.data.data;
};