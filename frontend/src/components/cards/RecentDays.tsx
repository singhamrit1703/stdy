import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import Card from "../ui/Card";

import type { Day } from "../../services/dayService";

interface RecentDaysProps {
  days: Day[];
}

function RecentDays({
  days,
}: RecentDaysProps) {
  const navigate = useNavigate();

  const recentDays = useMemo(() => {
    return [...days]
      .sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      )
      .slice(0, 5);
  }, [days]);

  return (
    <Card title="Recent Days">
      <div className="space-y-3">
        {recentDays.length === 0 && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 text-center text-zinc-500">
            No study days yet.
          </div>
        )}

        {recentDays.map((day) => (
          <button
            key={day.id}
            onClick={() => navigate(`/journey/day/${day.id}`)}
            className="
              w-full
              rounded-xl
              border
              border-zinc-800
              bg-zinc-950
              p-4
              text-left
              transition
              hover:border-blue-500
              hover:bg-zinc-900
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <p className="font-semibold text-white">
                    Day {day.dayNumber}
                  </p>

                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      day.status === "COMPLETED"
                        ? "bg-green-500"
                        : day.status === "ACTIVE"
                        ? "bg-blue-500"
                        : "bg-red-500"
                    }`}
                  />
                </div>

                <p className="mt-2 text-sm text-zinc-400">
                  {day.title}
                </p>

                {/* ✅ NEW: topic chips */}
                {day.topics && day.topics.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {day.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs text-zinc-400"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-right">
                <p className="text-sm text-zinc-500">
                  {new Date(day.date).toLocaleDateString()}
                </p>

                <p className="mt-2 text-xs uppercase tracking-wide text-zinc-600">
                  {day.status}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}

export default RecentDays;