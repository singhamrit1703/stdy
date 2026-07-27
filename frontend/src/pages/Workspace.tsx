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
      <div className="flex h-screen items-center justify-center">
        Project not found.
      </div>
    );
  }

  return (
    <PanelGroup direction="horizontal">
      <Panel defaultSize={20} minSize={15}>
        <Explorer projectId={projectId} />
      </Panel>

      <PanelResizeHandle className="w-1 bg-zinc-700" />

      <Panel defaultSize={80}>
        <PanelGroup direction="vertical">
          <Panel defaultSize={75}>
            <CodeEditor />
          </Panel>

          <PanelResizeHandle className="h-1 bg-zinc-700" />

          <Panel defaultSize={25} minSize={15}>
            <Terminal />
          </Panel>
        </PanelGroup>
      </Panel>
    </PanelGroup>
  );
};

export default Workspace;