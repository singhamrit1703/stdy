interface Props {
  open: boolean;
  name: string;
  onClose: () => void;
  onDelete: () => void;
}

const DeleteModal = ({
  open,
  name,
  onClose,
  onDelete,
}: Props) => {
  if (!open) return null;

  const handleDelete = () => {
    onDelete();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[420px] rounded-lg border border-zinc-700 bg-[#252526] p-5 shadow-2xl">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Delete
        </h2>

        <p className="text-zinc-300">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-red-400">
            {name}
          </span>
          ?
        </p>

        <p className="mt-2 text-sm text-zinc-500">
          This action cannot be undone.
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded bg-zinc-700 px-4 py-2 text-white transition hover:bg-zinc-600"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="rounded bg-red-600 px-4 py-2 text-white transition hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;