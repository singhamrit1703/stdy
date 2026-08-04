import { spawn } from "child_process";

const FORBIDDEN_COMMANDS = [
  "rm", "del", "format", "shutdown", "reboot",
  "sudo", "su", "chmod", "chown", "dd", "mkfs",
  "fdisk", "kill", "pkill", "systemctl",
];

export const runCommand = (
  command: string,
  cwd: string
): Promise<{ stdout: string; stderr: string; exitCode: number }> => {
  return new Promise((resolve) => {
    const parts = command.trim().split(" ");
    const cmd = parts[0];

    if (FORBIDDEN_COMMANDS.includes(cmd.toLowerCase())) {
      resolve({
        stdout: "",
        stderr: `Command "${cmd}" is not allowed for security reasons.`,
        exitCode: 1,
      });
      return;
    }

    const proc = spawn(parts[0], parts.slice(1), { cwd, shell: true });

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (data) => (stdout += data.toString()));
    proc.stderr.on("data", (data) => (stderr += data.toString()));

    proc.on("close", (code) => {
      resolve({ stdout, stderr, exitCode: code ?? 0 });
    });
  });
};