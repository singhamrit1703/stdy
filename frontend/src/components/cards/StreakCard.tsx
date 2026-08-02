import { Flame } from "lucide-react";

interface StreakCardProps {
  streak: number;
}

function StreakCard({ streak }: StreakCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900 px-6 py-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15">
        <Flame size={24} className="text-orange-400" />
      </div>

      <div>
        <p className="text-2xl font-bold text-white">{streak}d</p>
        <p className="text-xs text-zinc-500">day streak</p>
      </div>
    </div>
  );
}

export default StreakCard;