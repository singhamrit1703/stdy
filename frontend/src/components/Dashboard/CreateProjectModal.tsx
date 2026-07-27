import { useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreate: (
    name: string,
    description: string
  ) => Promise<void>;
}

const CreateProjectModal = ({
  open,
  onClose,
  onCreate,
}: Props) => {
  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");
  const [loading, setLoading] =
    useState(false);

  if (!open) return null;

  const handleSubmit = async () => {
    if (!name.trim()) return;

    setLoading(true);

    try {
      await onCreate(name, description);

      setName("");
      setDescription("");

      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="w-[450px] rounded-lg bg-[#1e1e1e] p-6 text-white">
        <h2 className="mb-6 text-2xl font-bold">
          Create Project
        </h2>

        <input
          className="mb-4 w-full rounded border border-zinc-700 bg-zinc-900 p-3"
          placeholder="Project Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <textarea
          className="mb-6 h-32 w-full rounded border border-zinc-700 bg-zinc-900 p-3"
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded bg-zinc-700 px-4 py-2"
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={handleSubmit}
            className="rounded bg-blue-600 px-4 py-2"
          >
            {loading
              ? "Creating..."
              : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateProjectModal;