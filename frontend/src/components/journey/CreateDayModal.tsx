import { useState } from "react";

import Button from "../ui/Button";

interface CreateDayModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (title: string) => Promise<void>;
}

function CreateDayModal({
  open,
  onClose,
  onCreate,
}: CreateDayModalProps) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSubmit() {
    if (!title.trim()) return;

    setLoading(true);

    await onCreate(title);

    setTitle("");
    setLoading(false);

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-7">

        <h2 className="text-2xl font-bold text-white">
          Create Study Day
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          Enter the topic for today's study session.
        </p>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Graphs"
          className="mt-6 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-blue-500"
        />

        <div className="mt-7 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Creating..." : "Create"}
          </Button>

        </div>

      </div>

    </div>
  );
}

export default CreateDayModal;