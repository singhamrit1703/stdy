interface StatusBadgeProps {
  status: "ACTIVE" | "COMPLETED" | "INCOMPLETE";
}

function StatusBadge({
  status,
}: StatusBadgeProps) {
  const colors = {
    ACTIVE:
      "bg-blue-500/15 text-blue-400 border-blue-500/30",

    COMPLETED:
      "bg-green-500/15 text-green-400 border-green-500/30",

    INCOMPLETE:
      "bg-red-500/15 text-red-400 border-red-500/30",
  };

  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-medium ${colors[status]}`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;