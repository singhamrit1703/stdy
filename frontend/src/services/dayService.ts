import api from "../api/axios";
import type { ApiResponse } from "../types/api";

export interface Day {
  id: string;
  dayNumber: number;
  title: string;
  date: string;
  studyTime: number;
  status: "ACTIVE" | "COMPLETED" | "SKIPPED";
}

export async function getAllDays() {
  const res = await api.get<ApiResponse<Day[]>>("/days");
  return res.data.data;
}

export async function getTodayDay() {
  const res = await api.get<ApiResponse<Day>>("/days/today");
  return res.data.data;
}

export async function createDay(title?: string) {
  const res = await api.post<ApiResponse<Day>>("/days", { title });
  return res.data.data;
}

export async function updateDay(id: string, data: Partial<Day>) {
  const res = await api.patch<ApiResponse<Day>>(`/days/${id}`, data);
  return res.data.data;
}

// ✅ Activity types — matches the nested folders-with-files shape from the backend
export interface ActivityFile {
  id: string;
  name: string;
  extension: string;
}

export interface ActivityFolder {
  id: string;
  name: string;
  files: ActivityFile[];
}

export interface ActivityGroup {
  project: { id: string; name: string };
  folders: ActivityFolder[];
}

export async function getDayActivity(date: string) {
  const res = await api.get<ApiResponse<ActivityGroup[]>>(
    `/days/${date}/activity`
  );
  return res.data.data;
}