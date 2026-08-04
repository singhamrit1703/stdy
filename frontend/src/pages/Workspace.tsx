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

  useEffect(() => {
    const state = location.state as { openFileId?: string } | null;

    if (state?.openFileId) {
      getFile(state.openFileId)
        .then((file) => {
          openFile({
            id: file.id,
            name: file.name,
            extension: file.extension,
            content: file.content,
          });
        })
        .catch(console.error)
        .finally(() => {
          navigate(location.pathname, { replace: true, state: null });
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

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
      console.error(err);
    }
  }

  if (!projectId) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#1e1e1e] text-white">
        Project not found.
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#1e1e1e]">
      <PanelGroup direction="horizontal" autoSaveId="workspace-layout-v2">
        <Panel defaultSize={20} minSize={15} maxSize={35}>
          <Explorer projectId={projectId} onOpenFile={handleOpenFile} />
        </Panel>

        <PanelResizeHandle className="w-[3px] bg-zinc-800 transition-colors hover:bg-blue-500" />

        <Panel defaultSize={55} minSize={30}>
          <CodeEditor />
        </Panel>

        <PanelResizeHandle className="w-[3px] bg-zinc-800 transition-colors hover:bg-blue-500" />

        <Panel defaultSize={25} minSize={15} maxSize={45}>
          <Terminal />
        </Panel>
      </PanelGroup>
    </div>
  );
};

export default Workspace;