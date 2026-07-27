import type { Day } from "../../services/dayService";

import StatusBadge from "./StatusBadge";

interface SelectedDayCardProps {
  day: Day | null;
}

function SelectedDayCard({
  day,
}: SelectedDayCardProps) {
  if (!day) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-2xl font-bold text-white">
          Selected Day
        </h2>

        <div className="mt-12 flex flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950">
            <span className="text-2xl">📅</span>
          </div>

          <p className="text-lg font-medium text-white">
            No Day Selected
          </p>

          <p className="mt-2 text-sm text-zinc-500">
            Select a study day from the calendar.
          </p>
        </div>
      </div>
    );
  }

  const studyDate = new Date(day.date);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-500">
            Study Day
          </p>

          <h2 className="mt-1 text-3xl font-bold text-white">
            Day {day.dayNumber}
          </h2>
        </div>

        <StatusBadge status={day.status} />
      </div>

      <div className="mt-8 space-y-6">
        <div>
          <p className="text-sm text-zinc-500">
            Topic
          </p>

          <p className="mt-1 text-lg font-medium text-white">
            {day.title}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-500">
              Study Time
            </p>

            <p className="mt-2 text-2xl font-bold text-white">
              {day.studyTime}
            </p>

            <p className="text-sm text-zinc-500">
              minutes
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-xs uppercase tracking-wide text-zinc-500">
              Date
            </p>

            <p className="mt-2 text-lg font-semibold text-white">
              {studyDate.toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            Progress
          </p>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-800">
            <div
              className={`h-full rounded-full ${
                day.status === "COMPLETED"
                  ? "w-full bg-green-500"
                  : day.status === "ACTIVE"
                  ? "w-1/2 bg-blue-500"
                  : "w-1/4 bg-red-500"
              }`}
            />
          </div>

          <p className="mt-2 text-sm text-zinc-500">
            {day.status}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SelectedDayCard;