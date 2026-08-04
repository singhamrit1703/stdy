import { spawn } from "child_process";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import os from "os";

const SCRATCH_DIR = path.join(os.tmpdir(), "studyos-run");

export async function runCode(
  fileName: string,
  extension: string,
  content: string
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
  await mkdir(SCRATCH_DIR, { recursive: true });

  const ext = extension.toLowerCase();
  const safeName = fileName.replace(/[^a-zA-Z0-9_-]/g, "_") || "program";

  if (ext === "cpp" || ext === "cc" || ext === "cxx") {
    const srcPath = path.join(SCRATCH_DIR, `${safeName}.cpp`);
    const exeName = process.platform === "win32" ? `${safeName}.exe` : `./${safeName}`;
    const exePath = path.join(SCRATCH_DIR, exeName);

    await writeFile(srcPath, content, "utf-8");

    const compile = await runProcess("g++", [srcPath, "-o", exePath], SCRATCH_DIR);
    if (compile.exitCode !== 0) {
      return compile;
    }

    return runProcess(exePath, [], SCRATCH_DIR);
  }

  if (ext === "py") {
    const srcPath = path.join(SCRATCH_DIR, `${safeName}.py`);
    await writeFile(srcPath, content, "utf-8");
    const pythonCmd = process.platform === "win32" ? "python" : "python3";
    return runProcess(pythonCmd, [srcPath], SCRATCH_DIR);
  }

  return {
    stdout: "",
    stderr: `Running .${extension} files isn't supported yet.`,
    exitCode: 1,
  };
}

function runProcess(
  cmd: string,
  args: string[],
  cwd: string
): Promise<{ stdout: string; stderr: string; exitCode: number }> {
  return new Promise((resolve) => {
    const proc = spawn(cmd, args, { cwd, shell: false });

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));

    proc.on("error", (err) => {
      resolve({ stdout, stderr: stderr + err.message, exitCode: 1 });
    });

    proc.on("close", (code) => {
      resolve({ stdout, stderr, exitCode: code ?? 0 });
    });
  });
}