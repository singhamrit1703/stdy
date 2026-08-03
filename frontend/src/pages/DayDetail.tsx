import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FileCode2, FileText, X, Plus } from "lucide-react";

import DashboardLayout from "../components/layout/DashboardLayout";
import {
  getDayDetail,
  updateDayDetails,
  type DayDetail,
} from "../services/dayService";
import { createFile } from "../services/fileApi";

type PendingCreate = "code" | "note" | null;

function DayDetailPage() {
  const { dayId } = useParams<{ dayId: string }>();
  const navigate = useNavigate();

  const [detail, setDetail] = useState<DayDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [newTopic, setNewTopic] = useState("");
  const [summaryDraft, setSummaryDraft] = useState("");

  // ✅ Title editing state
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");

  const [pendingCreate, setPendingCreate] = useState<PendingCreate>(null);
  const [createValue, setCreateValue] = useState("");

  async function load() {
    if (!dayId) return;
    setLoading(true);
    try {
      const data = await getDayDetail(dayId);
      setDetail(data);
      setSummaryDraft(data.day.summary ?? "");
      setTitleDraft(data.day.title); // ✅ Initialize title draft
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayId]);

  async function addTopic() {
    if (!detail || !newTopic.trim()) return;
    const topics = [...detail.day.topics, newTopic.trim()];
    await updateDayDetails(detail.day.id, { topics });
    setNewTopic("");
    load();
  }

  async function removeTopic(topic: string) {
    if (!detail) return;
    const topics = detail.day.topics.filter((t) => t !== topic);
    await updateDayDetails(detail.day.id, { topics });
    load();
  }

  async function saveSummary() {
    if (!detail) return;
    await updateDayDetails(detail.day.id, { summary: summaryDraft });
  }

  // ✅ Submit title change
  async function submitTitle() {
    if (!detail) return;
    const trimmed = titleDraft.trim();
    if (trimmed && trimmed !== detail.day.title) {
      await updateDayDetails(detail.day.id, { title: trimmed });
      load();
    }
    setEditingTitle(false);
  }

  function startCreate(kind: "code" | "note") {
    setPendingCreate(kind);
    setCreateValue("");
  }

  function cancelCreate() {
    setPendingCreate(null);
    setCreateValue("");
  }

  async function submitCreate() {
    if (!detail?.folderId || !pendingCreate || !createValue.trim()) {
      cancelCreate();
      return;
    }

    if (pendingCreate === "note") {
      const name = createValue.replace(/\.md$/i, "");
      await createFile(detail.folderId, { name, extension: "md" });
    } else {
      const parts = createValue.split(".");
      const extension = parts.length > 1 ? parts.pop()! : "txt";
      const name = parts.join(".") || createValue;
      await createFile(detail.folderId, { name, extension });
    }

    cancelCreate();
    load();
  }

  if (loading || !detail) {
    return (
      <DashboardLayout>
        <p className="text-zinc-500">Loading...</p>
      </DashboardLayout>
    );
  }

  const { day, codeFiles, notes, folderId } = detail;

  return (
    <DashboardLayout>
      <div className="mb-2 text-sm text-zinc-500">
        <button onClick={() => navigate("/journey")} className="hover:underline">
          Journey
        </button>
        {" / "}
        <span className="text-white">Day {day.dayNumber}</span>
      </div>

      <div className="mb-8 flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-500">
            {new Date(day.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

          {/* ✅ Editable title */}
          {editingTitle ? (
            <input
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitTitle();
                if (e.key === "Escape") {
                  setTitleDraft(day.title);
                  setEditingTitle(false);
                }
              }}
              onBlur={submitTitle}
              className="mt-1 w-full rounded-lg border border-blue-500 bg-zinc-950 px-2 py-1 text-4xl font-bold text-white outline-none"
            />
          ) : (
            <h1
              onClick={() => setEditingTitle(true)}
              className="mt-1 cursor-text text-4xl font-bold text-white hover:opacity-80"
              title="Click to edit topic name"
            >
              {day.title}
            </h1>
          )}
        </div>

        <div className="text-right">
          <p className="text-2xl font-bold text-white">
            {day.studyTime ?? 0}m
          </p>
          <p className="text-xs text-zinc-500">study time</p>
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Topics Studied
        </p>

        <div className="flex flex-wrap gap-2">
          {day.topics.map((topic) => (
            <span
              key={topic}
              className="flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-sm text-zinc-200"
            >
              {topic}
              <button onClick={() => removeTopic(topic)}>
                <X size={12} className="text-zinc-500 hover:text-red-400" />
              </button>
            </span>
          ))}

          <input
            value={newTopic}
            onChange={(e) => setNewTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTopic()}
            placeholder="Add topic..."
            className="w-32 rounded-full border border-dashed border-zinc-700 bg-transparent px-3 py-1.5 text-sm text-white outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Code Files
            </p>
            {folderId && (
              <button
                onClick={() => startCreate("code")}
                className="flex items-center gap-1 text-xs font-medium text-blue-400 hover:underline"
              >
                <Plus size={12} /> New file
              </button>
            )}
          </div>

          <div className="space-y-2">
            {codeFiles.length === 0 && pendingCreate !== "code" && (
              <p className="text-sm text-zinc-600">No code files yet.</p>
            )}

            {codeFiles.map((file) => (
              <div
                key={file.id}
                onClick={() =>
                  detail.projectId &&
                  navigate(`/workspace/${detail.projectId}`, {
                    state: { openFileId: file.id },
                  })
                }
                className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 hover:bg-zinc-800"
              >
                <div className="flex items-center gap-2">
                  <FileCode2 size={16} className="text-blue-400" />
                  <span className="text-sm text-zinc-200">{file.name}</span>
                </div>
                <span className="text-xs text-zinc-600">
                  {new Date(file.updatedAt).toLocaleDateString()}
                </span>
              </div>
            ))}

            {pendingCreate === "code" && (
              <input
                autoFocus
                value={createValue}
                onChange={(e) => setCreateValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitCreate();
                  if (e.key === "Escape") cancelCreate();
                }}
                onBlur={submitCreate}
                placeholder="filename.ext"
                className="w-full rounded-lg border border-blue-500 bg-zinc-950 px-2 py-2 text-sm text-white outline-none"
              />
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              Notes
            </p>
            {folderId && (
              <button
                onClick={() => startCreate("note")}
                className="flex items-center gap-1 text-xs font-medium text-blue-400 hover:underline"
              >
                <Plus size={12} /> New note
              </button>
            )}
          </div>

          <div className="space-y-2">
            {notes.length === 0 && pendingCreate !== "note" && (
              <p className="text-sm text-zinc-600">No notes yet.</p>
            )}

            {notes.map((file) => (
              <div
                key={file.id}
                onClick={() =>
                  detail.projectId &&
                  navigate(`/workspace/${detail.projectId}`, {
                    state: { openFileId: file.id },
                  })
                }
                className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 hover:bg-zinc-800"
              >
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-green-400" />
                  <span className="text-sm text-zinc-200">{file.name}</span>
                </div>
                <span className="text-xs text-zinc-600">
                  {new Date(file.updatedAt).toLocaleDateString()}
                </span>
              </div>
            ))}

            {pendingCreate === "note" && (
              <input
                autoFocus
                value={createValue}
                onChange={(e) => setCreateValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitCreate();
                  if (e.key === "Escape") cancelCreate();
                }}
                onBlur={submitCreate}
                placeholder="Note title"
                className="w-full rounded-lg border border-blue-500 bg-zinc-950 px-2 py-2 text-sm text-white outline-none"
              />
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Day Summary
        </p>

        <textarea
          value={summaryDraft}
          onChange={(e) => setSummaryDraft(e.target.value)}
          onBlur={saveSummary}
          placeholder="What did you learn today?"
          rows={4}
          className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-200 outline-none focus:border-blue-500"
        />
      </div>
    </DashboardLayout>
  );
}

export default DayDetailPage;