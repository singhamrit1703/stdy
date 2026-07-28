import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  initialValue: string;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

const RenameModal = ({
  open,
  initialValue,
  onClose,
  onSubmit,
}: Props) => {
  const [name, setName] = useState("");

  useEffect(() => {
    if (open) {
      setName(initialValue);
    }
  }, [open, initialValue]);

  if (!open) return null;

  const handleSubmit = () => {
    const value = name.trim();

    if (!value) return;

    if (value === initialValue.trim()) {
      onClose();
      return;
    }

    onSubmit(value);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[420px] rounded-lg border border-zinc-700 bg-[#252526] p-5 shadow-2xl">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Rename
        </h2>

        <input
          autoFocus
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmit();
            }

            if (e.key === "Escape") {
              onClose();
            }
          }}
          className="w-full rounded border border-zinc-700 bg-[#1e1e1e] px-3 py-2 text-white outline-none transition focus:border-blue-500"
        />

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded bg-zinc-700 px-4 py-2 text-white transition hover:bg-zinc-600"
          >
            Cancel
          </button>

          <button
            disabled={!name.trim()}
            onClick={handleSubmit}
            className="rounded bg-blue-600 px-4 py-2 text-white transition enabled:hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Rename
          </button>
        </div>
      </div>
    </div>
  );
};

export default RenameModal;