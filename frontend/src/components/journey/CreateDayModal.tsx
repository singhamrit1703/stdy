import { useState } from "react";
import { X } from "lucide-react";

interface CreateDayModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: () => void; // ✅ FIXED: Removed title parameter
}

function CreateDayModal({ open, onClose, onCreate }: CreateDayModalProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(); // ✅ Call without title
    setTitle("");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-[#1e1e1e] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Create New Day</h2>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4">
          <p className="mb-4 text-sm text-zinc-400">
            The day will be automatically titled with the next day number.
          </p>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Create Day
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded bg-zinc-700 px-4 py-2 text-white hover:bg-zinc-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateDayModal;