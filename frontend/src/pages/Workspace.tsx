import { useParams } from "react-router-dom";
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

import Explorer from "../components/Explorer/Explorer";
import CodeEditor from "../components/Editor/CodeEditor";
import Terminal from "../components/Terminal/Terminal";

const Workspace = () => {
  const { projectId } = useParams();

  if (!projectId) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#1e1e1e] text-white">
        Project not found.
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#1e1e1e]">
      <PanelGroup
        direction="horizontal"
        autoSaveId="workspace-layout"
      >
        <Panel
          defaultSize={22}
          minSize={15}
          maxSize={40}
        >
          <Explorer projectId={projectId} />
        </Panel>

        <PanelResizeHandle className="w-[3px] bg-zinc-800 transition-colors hover:bg-blue-500" />

        <Panel defaultSize={78}>
          <PanelGroup
            direction="vertical"
            autoSaveId="editor-layout"
          >
            <Panel
              defaultSize={75}
              minSize={35}
            >
              <CodeEditor />
            </Panel>

            <PanelResizeHandle className="h-[3px] bg-zinc-800 transition-colors hover:bg-blue-500" />

            <Panel
              defaultSize={25}
              minSize={10}
              maxSize={60}
            >
              <Terminal />
            </Panel>
          </PanelGroup>
        </Panel>
      </PanelGroup>
    </div>
  );
};

export default Workspace;