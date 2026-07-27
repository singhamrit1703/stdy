import DashboardLayout from "../components/layout/DashboardLayout";

import FileExplorer from "../components/files/FileExplorer";
import FilePreview from "../components/files/FilePreview.tsx";

function Files() {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Files
        </h1>

        <p className="mt-2 text-zinc-500">
          Manage your study folders, notes and code.
        </p>
      </div>

      <div className="grid h-[calc(100vh-220px)] grid-cols-12 gap-6">
        <div className="col-span-4">
          <FileExplorer />
        </div>

        <div className="col-span-8">
          <FilePreview />
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Files;