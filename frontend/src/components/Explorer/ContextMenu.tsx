interface Props {
  x: number;
  y: number;
  isFolder: boolean;
  isDayFolder: boolean;
  onNewFile: () => void;
  onNewFolder: () => void;
  onRename: () => void;
  onDelete: () => void;
  onClose: () => void;
}

const ContextMenu = ({
  x,
  y,
  isFolder,
  isDayFolder,
  onNewFile,
  onNewFolder,
  onRename,
  onDelete,
  onClose,
}: Props) => {
  return (
    <>
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      <div
        className="fixed z-50 w-56 rounded-md border border-zinc-700 bg-[#252526] py-1 shadow-xl"
        style={{
          left: x,
          top: y,
        }}
      >
        {isFolder && (
          <>
            <button
              onClick={() => {
                onNewFile();
                onClose();
              }}
              className="w-full px-4 py-2 text-left text-sm text-white hover:bg-zinc-700"
            >
              New File
            </button>

            <button
              onClick={() => {
                onNewFolder();
                onClose();
              }}
              className="w-full px-4 py-2 text-left text-sm text-white hover:bg-zinc-700"
            >
              New Folder
            </button>

            <div className="my-1 border-t border-zinc-700" />
          </>
        )}

        {!isDayFolder && (
          <button
            onClick={() => {
              onRename();
              onClose();
            }}
            className="w-full px-4 py-2 text-left text-sm text-white hover:bg-zinc-700"
          >
            Rename
          </button>
        )}

        {!isDayFolder && (
          <button
            onClick={() => {
              onDelete();
              onClose();
            }}
            className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-500/10"
          >
            Delete
          </button>
        )}

        {isDayFolder && (
          <div className="px-4 py-2 text-xs text-zinc-400">
            Day folders cannot be renamed or deleted.
          </div>
        )}
      </div>
    </>
  );
};

export default ContextMenu;