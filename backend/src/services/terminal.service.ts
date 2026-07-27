import { spawn } from "child_process";

export const runCommand = (
  command: string,
  cwd: string
): Promise<{
  stdout: string;
  stderr: string;
  exitCode: number;
}> => {
  return new Promise((resolve) => {
    const parts = command.trim().split(" ");

    const process = spawn(parts[0], parts.slice(1), {
      cwd,
      shell: true,
    });

    let stdout = "";
    let stderr = "";

    process.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    process.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    process.on("close", (code) => {
      resolve({
        stdout,
        stderr,
        exitCode: code ?? 0,
      });
    });
  });
};