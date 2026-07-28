import { WebSocketServer } from "ws";
import * as pty from "node-pty";
import type { Server } from "http";

export const setupTerminalSocket = (server: Server) => {
  const wss = new WebSocketServer({
    server,
    path: "/terminal",
  });

  wss.on("connection", (socket) => {
    let terminal: pty.IPty | null = null;

    socket.on("message", (message) => {
      const data = JSON.parse(message.toString());

      switch (data.type) {
        case "start": {
          if (terminal) {
            terminal.kill();
          }

          terminal = pty.spawn(
            process.platform === "win32"
              ? "powershell.exe"
              : "bash",
            [],
            {
              name: "xterm-256color",
              cols: data.cols ?? 120,
              rows: data.rows ?? 30,
              cwd: data.cwd,
              env: process.env,
            }
          );

          terminal.onData((output) => {
            if (socket.readyState === socket.OPEN) {
              socket.send(
                JSON.stringify({
                  type: "stdout",
                  data: output,
                })
              );
            }
          });

          terminal.onExit(({ exitCode }) => {
            if (socket.readyState === socket.OPEN) {
              socket.send(
                JSON.stringify({
                  type: "exit",
                  code: exitCode,
                })
              );
            }
          });

          break;
        }

        case "input": {
          terminal?.write(data.data);
          break;
        }

        case "resize": {
          if (terminal) {
            terminal.resize(
              data.cols,
              data.rows
            );
          }
          break;
        }
      }
    });

    socket.on("close", () => {
      terminal?.kill();
    });
  });
};