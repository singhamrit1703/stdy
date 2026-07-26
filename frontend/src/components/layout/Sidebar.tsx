import {
  CalendarDays,
  FolderOpen,
  Star,
  Pin,
  Settings,
} from "lucide-react";

const menu = [
  {
    name: "Journey",
    icon: CalendarDays,
  },
  {
    name: "Files",
    icon: FolderOpen,
  },
  {
    name: "Favorites",
    icon: Star,
  },
  {
    name: "Pinned",
    icon: Pin,
  },
  {
    name: "Settings",
    icon: Settings,
  },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 p-5">
      <h2 className="text-white text-lg font-semibold mb-8">
        Navigation
      </h2>

      <div className="space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
            >
              <Icon size={20} />
              {item.name}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;