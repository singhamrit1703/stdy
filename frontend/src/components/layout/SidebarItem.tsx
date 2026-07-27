import type { LucideIcon } from "lucide-react";

interface SidebarItemProps {
  icon: LucideIcon;
  title: string;
  active?: boolean;
  onClick?: () => void;
}

function SidebarItem({
  icon: Icon,
  title,
  active = false,
  onClick,
}: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        group
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        text-sm
        font-medium
        transition-all
        duration-200
        ${
          active
            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
            : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
        }
      `}
    >
      <Icon
        size={19}
        className={`transition-colors ${
          active
            ? "text-white"
            : "text-zinc-500 group-hover:text-white"
        }`}
      />

      <span className="flex-1 text-left">
        {title}
      </span>
    </button>
  );
}

export default SidebarItem;