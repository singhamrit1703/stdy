import {
  Bell,
  Search,
  UserCircle2,
  Plus,
} from "lucide-react";

function Navbar() {
  const today = new Date();

  const greeting =
    today.getHours() < 12
      ? "Good Morning"
      : today.getHours() < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-8">
        <div>
          <p className="text-sm text-zinc-500">
            {greeting}
          </p>

          <h1 className="mt-1 text-xl font-bold text-white">
            Welcome back, Amrit
          </h1>
        </div>

        <div className="flex items-center gap-5">
          <div className="relative w-[420px]">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
            />

            <input
              type="text"
              placeholder="Search days, notes, files..."
              className="
                h-11
                w-full
                rounded-xl
                border
                border-zinc-800
                bg-zinc-900
                pl-11
                pr-4
                text-sm
                text-white
                outline-none
                transition-all
                placeholder:text-zinc-500
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/20
              "
            />
          </div>

          <button
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-zinc-800
              bg-zinc-900
              text-zinc-400
              transition-all
              hover:border-blue-500
              hover:text-white
            "
          >
            <Plus size={18} />
          </button>

          <button
            className="
              relative
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              border
              border-zinc-800
              bg-zinc-900
              text-zinc-400
              transition-all
              hover:border-blue-500
              hover:text-white
            "
          >
            <Bell size={18} />

            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600/20">
              <UserCircle2
                size={30}
                className="text-blue-500"
              />
            </div>

            <div>
              <p className="font-semibold text-white">
                Amrit
              </p>

              <p className="text-xs text-zinc-500">
                IIT Mandi
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;