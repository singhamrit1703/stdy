import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getProjects } from "../services/projectApi";
import type { Project } from "../types/project";
import api from "../api/axios";

function Settings() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [defaultProjectId, setDefaultProjectId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProjects().then(setProjects).catch(console.error);
    api.get("/users/me").then((res) => {
      setDefaultProjectId(res.data.data.defaultProjectId);
    }).catch(console.error);
  }, []);

  async function handleSelect(projectId: string) {
    setSaving(true);
    try {
      await api.patch("/users/me/default-project", { projectId });
      setDefaultProjectId(projectId);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-white">Settings</h1>
      <p className="mt-2 text-zinc-500">Application settings.</p>

      <div className="mt-8 max-w-md">
        <label className="mb-2 block text-sm font-medium text-zinc-400">
          Default project for new Day folders
        </label>

        <select
          value={defaultProjectId ?? ""}
          onChange={(e) => handleSelect(e.target.value)}
          disabled={saving}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-white outline-none focus:border-blue-500"
        >
          <option value="" disabled>
            Select a project
          </option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <p className="mt-2 text-xs text-zinc-500">
          Each new day (Day 1, Day 2, ...) will automatically create a
          matching folder in this project.
        </p>
      </div>
    </DashboardLayout>
  );
}

export default Settings;