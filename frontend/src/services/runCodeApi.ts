import api from "../api/axios";

export interface RunResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

export async function runCode(fileName: string, extension: string, content: string) {
  const res = await api.post<{ success: boolean; message: string; data: RunResult }>(
    "/run-code",
    { fileName, extension, content }
  );
  return res.data.data;
}