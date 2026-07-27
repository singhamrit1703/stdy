import api from "../api/axios";

export interface Day {
  id: string;
  dayNumber: number;
  title: string;
  date: string;
  studyTime: number;
  status: "ACTIVE" | "COMPLETED" | "INCOMPLETE";
}

import type { ApiResponse } from "../types/api";

export async function getAllDays() {
  const res = await api.get<ApiResponse<Day[]>>("/days");

  return res.data.data;
}

export async function getTodayDay() {
  const res = await api.get<ApiResponse<Day>>("/days/today");

  return res.data.data;
}

export async function createDay(title: string) {
  const res = await api.post<ApiResponse<Day>>("/days", {
    title,
  });

  return res.data.data;
}

export async function updateDay(
  id: string,
  data: Partial<Day>
) {
  const res = await api.patch<ApiResponse<Day>>(
    `/days/${id}`,
    data
  );

  return res.data.data;
}