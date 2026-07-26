import { Search, Bell, UserCircle2 } from "lucide-react";

function Navbar() {
  return (
    <header className="h-16 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6">
      <h1 className="text-xl font-bold text-white">
        StudyOS
      </h1>

      <div className="flex items-center gap-4">
        <div className="flex items-center bg-zinc-800 rounded-lg px-3 py-2 w-80">
          <Search size={18} className="text-zinc-400" />

          <input
            type="text"
            placeholder="Search..."
            className="ml-2 bg-transparent outline-none text-white w-full placeholder:text-zinc-500"
          />
        </div>

        <Bell
          className="text-zinc-400 cursor-pointer hover:text-white"
          size={20}
        />

        <UserCircle2
          className="text-zinc-300"
          size={34}
        />
      </div>
    </header>
  );
}

export default Navbar;