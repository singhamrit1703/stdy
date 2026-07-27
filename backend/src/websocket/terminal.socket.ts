import { WebSocketServer } from "ws";
import { spawn } from "child_process";
import type { Server } from "http";
import type { ChildProcessWithoutNullStreams } from "child_process";

export const setupTerminalSocket = (server: Server) => {
  const wss = new WebSocketServer({
    server,
    path: "/terminal",
  });

  wss.on("connection", (socket) => {
    let terminal: ChildProcessWithoutNullStreams | null = null;

    socket.on("message", (message) => {
      const data = JSON.parse(message.toString());

      if (data.type === "start") {
        terminal = spawn(
          process.platform === "win32" ? "cmd.exe" : "bash",
          [],
          {
            cwd: data.cwd,
            shell: true,
          }
        ) as ChildProcessWithoutNullStreams;

        terminal.stdout.on("data", (chunk: Buffer) => {
          socket.send(
            JSON.stringify({
              type: "stdout",
              data: chunk.toString(),
            })
          );
        });

        terminal.stderr.on("data", (chunk: Buffer) => {
          socket.send(
            JSON.stringify({
              type: "stderr",
              data: chunk.toString(),
            })
          );
        });

        terminal.on("close", (code) => {
          socket.send(
            JSON.stringify({
              type: "exit",
              code,
            })
          );
        });
      }

      if (data.type === "input" && terminal) {
        terminal.stdin.write(data.data);
      }
    });

    socket.on("close", () => {
      if (terminal) {
        terminal.kill();
      }
    });
  });
};