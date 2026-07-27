import http from "http";
import app from "./app.js";
import { setupTerminalSocket } from "./websocket/terminal.socket.js";

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

setupTerminalSocket(server);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});