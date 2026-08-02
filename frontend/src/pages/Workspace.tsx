import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

import Explorer from "../components/Explorer/Explorer";
import CodeEditor from "../components/Editor/CodeEditor";
import Terminal from "../components/Terminal/Terminal";
import { useEditor } from "../context/EditorContext";
import { getFile } from "../services/fileApi";

const Workspace = () => {
  const { projectId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { openFile } = useEditor();

  // ✅ Handler for opening files from Explorer
  async function handleOpenFile(fileId: string) {
    try {
      const file = await getFile(fileId);
      openFile({
        id: file.id,
        name: file.name,
        extension: file.extension,
        content: file.content,
      });
    } catch (err) {
      console.error("Failed to open file:", err);
    }
  }

  // ✅ Effect for opening files from navigation state (e.g., Journey activity clicks)
  useEffect(() => {
    const state = location.state as { openFileId?: string } | null;

    if (state?.openFileId) {
      handleOpenFile(state.openFileId)
        .catch(console.error)
        .finally(() => {
          // Clear the navigation state so re-rendering doesn't reopen it
          navigate(location.pathname, { replace: true, state: null });
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  if (!projectId) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#1e1e1e] text-white">
        Project not found.
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#1e1e1e]">
      <PanelGroup direction="horizontal" autoSaveId="workspace-layout">
        <Panel defaultSize={22} minSize={15} maxSize={40}>
          <Explorer projectId={projectId} onOpenFile={handleOpenFile} />
        </Panel>

        <PanelResizeHandle className="w-[3px] bg-zinc-800 transition-colors hover:bg-blue-500" />

        <Panel defaultSize={78}>
          <PanelGroup direction="vertical" autoSaveId="editor-layout">
            <Panel defaultSize={75} minSize={35}>
              <CodeEditor />
            </Panel>

            <PanelResizeHandle className="h-[3px] bg-zinc-800 transition-colors hover:bg-blue-500" />

            <Panel defaultSize={25} minSize={10} maxSize={60}>
              <Terminal />
            </Panel>
          </PanelGroup>
        </Panel>
      </PanelGroup>
    </div>
  );
};

export default Workspace;