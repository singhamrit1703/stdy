import { useEffect, useRef } from "react";

import { Terminal as XTerm } from "xterm";
import { FitAddon } from "xterm-addon-fit";

import "xterm/css/xterm.css";
import { useTerminal } from "../../context/TerminalContext";

const Terminal = () => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const { registerSendInput, setTerminalReady, registerWriter } = useTerminal();

  useEffect(() => {
    if (!terminalRef.current) return;

    const term = new XTerm({
      cursorBlink: true,
      convertEol: true,
      fontSize: 14,
      theme: {
        background: "#1e1e1e",
        foreground: "#ffffff",
      },
    });

    const fitAddon = new FitAddon();

    term.loadAddon(fitAddon);

    term.open(terminalRef.current);

    setTimeout(() => {
      fitAddon.fit();
      term.focus();
    }, 100);

    const socket = new WebSocket(
      "ws://localhost:5000/terminal"
    );

    // ✅ Register the send input function with the context
    registerSendInput((data: string) => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: "input",
            data,
          })
        );
      }
    });

    // ✅ Register the writer function with the context
    registerWriter((text: string) => {
      term.write(text);
    });

    socket.onopen = () => {
      socket.send(
        JSON.stringify({
          type: "start",
          cwd: "C:\\Users\\singh\\OneDrive\\Desktop\\Gitdemo\\StudyOs",
          cols: term.cols,
          rows: term.rows,
        })
      );

      term.focus();
      setTerminalReady(true);
    };

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);

      switch (message.type) {
        case "stdout":
          term.write(message.data);
          break;

        case "stderr":
          term.write(message.data);
          break;

        case "exit":
          term.writeln(
            `\r\nProcess exited (${message.code})`
          );
          break;
      }
    };

    socket.onclose = () => {
      setTerminalReady(false);
    };

    socket.onerror = () => {
      setTerminalReady(false);
    };

    terminalRef.current.addEventListener(
      "click",
      () => {
        term.focus();
      }
    );

    term.onData((data) => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: "input",
            data,
          })
        );
      }
    });

    const resize = () => {
      fitAddon.fit();

      if (socket.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: "resize",
            cols: term.cols,
            rows: term.rows,
          })
        );
      }
    };

    window.addEventListener(
      "resize",
      resize
    );

    return () => {
      window.removeEventListener(
        "resize",
        resize
      );

      if (socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
      setTerminalReady(false);
      term.dispose();
    };
  }, [registerSendInput, setTerminalReady, registerWriter]);

  return (
    <div className="h-full w-full overflow-hidden bg-[#1e1e1e]">
      <div
        ref={terminalRef}
        className="h-full w-full"
      />
    </div>
  );
};

export default Terminal;