import {
  LayoutDashboard,
  CalendarDays,
  FolderOpen,
  Star,
  Settings,
  LogOut,
  UserCircle2,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
        : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
    }`;

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-zinc-800 bg-zinc-950">
      <div className="border-b border-zinc-800 px-8 py-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
            S
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              StudyOS
            </h1>

            <p className="text-sm text-zinc-500">
              Your Learning Workspace
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div>
          <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-600">
            Workspace
          </p>

          <div className="space-y-2">
            <NavLink
              to="/dashboard"
              className={linkClass}
            >
              <LayoutDashboard size={20} />
              Dashboard
            </NavLink>

            <NavLink
              to="/journey"
              className={linkClass}
            >
              <CalendarDays size={20} />
              Journey
            </NavLink>

            <NavLink
              to="/files"
              className={linkClass}
            >
              <FolderOpen size={20} />
              Files
            </NavLink>
          </div>
        </div>

        <div className="mt-10">
          <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-600">
            Library
          </p>

          <div className="space-y-2">
            <NavLink
              to="/favorites"
              className={linkClass}
            >
              <Star size={20} />
              Favorites
            </NavLink>
          </div>
        </div>

        <div className="mt-10">
          <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-600">
            Preferences
          </p>

          <div className="space-y-2">
            <NavLink
              to="/settings"
              className={linkClass}
            >
              <Settings size={20} />
              Settings
            </NavLink>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 p-6">
        <div className="mb-5 flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600/20">
            <UserCircle2
              size={32}
              className="text-blue-500"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-white">
              Amrit
            </p>

            <p className="truncate text-sm text-zinc-500">
              IIT Mandi
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-red-500/30 px-4 py-3 font-medium text-red-400 transition-all duration-200 hover:bg-red-500 hover:text-white"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;