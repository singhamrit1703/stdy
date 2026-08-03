import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileCode2, FileText, Folder } from "lucide-react";

import type { Day } from "../../services/dayService";
import {
  getDayActivity,
  type ActivityGroup,
} from "../../services/dayService";

import StatusBadge from "./StatusBadge";

interface SelectedDayCardProps {
  date: Date;
  day: Day | null;
}

// ✅ FIXED: Build date string from local components, not UTC
function toLocalDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function SelectedDayCard({ date, day }: SelectedDayCardProps) {
  const navigate = useNavigate();
  const [activity, setActivity] = useState<ActivityGroup[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // ✅ Use local date string, not UTC
    const dateStr = toLocalDateStr(date);

    setLoading(true);
    getDayActivity(dateStr)
      .then(setActivity)
      .catch((err) => {
        console.error(err);
        setActivity([]);
      })
      .finally(() => setLoading(false));
  }, [date]);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-zinc-500">
            {day ? "Study Day" : "Selected Date"}
          </p>

          {/* ✅ Clickable day heading - navigates to day detail page */}
          {day ? (
            <h2
              onClick={() => navigate(`/journey/day/${day.id}`)}
              className="mt-1 cursor-pointer text-3xl font-bold text-white hover:underline"
            >
              Day {day.dayNumber}
            </h2>
          ) : (
            <h2 className="mt-1 text-3xl font-bold text-white">
              {date.toLocaleDateString()}
            </h2>
          )}
        </div>

        {day && (
          <StatusBadge
            status={day.status === "SKIPPED" ? "INCOMPLETE" : day.status}
          />
        )}
      </div>

      <div className="mt-8 space-y-6">
        {day && (
          <>
            <div>
              <p className="text-sm text-zinc-500">Topic</p>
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
                <p className="text-sm text-zinc-500">minutes</p>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <p className="text-xs uppercase tracking-wide text-zinc-500">
                  Date
                </p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {date.toLocaleDateString()}
                </p>
              </div>
            </div>
          </>
        )}

        {!day && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-sm text-zinc-500">
              No study day record exists for {date.toLocaleDateString()}, but
              here's any file activity from that date.
            </p>
          </div>
        )}

        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            Activity
          </p>

          {loading ? (
            <p className="mt-3 text-sm text-zinc-400">Loading...</p>
          ) : activity.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500">
              No activity on this day
            </p>
          ) : (
            <div className="mt-3 space-y-4">
              {activity.map((group) => (
                <div key={group.project.id}>
                  <p className="mb-2 text-sm font-medium text-white">
                    {group.project.name}
                  </p>

                  {group.folders.map((folder) => (
                    <div key={folder.id} className="ml-2">
                      <div className="flex items-center gap-1 text-xs text-zinc-500">
                        <Folder size={12} />
                        <span>{folder.name}</span>
                      </div>

                      <div className="ml-4 space-y-1">
                        {folder.files.map((file) => (
                          <div
                            key={file.id}
                            onClick={() =>
                              navigate(`/workspace/${group.project.id}`, {
                                state: { openFileId: file.id },
                              })
                            }
                            className="flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-sm text-zinc-300 hover:bg-zinc-800"
                          >
                            {["cpp", "js", "ts"].includes(file.extension) ? (
                              <FileCode2 size={14} className="text-blue-400" />
                            ) : (
                              <FileText size={14} className="text-green-400" />
                            )}
                            <span className="truncate">{file.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {day && (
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

            <p className="mt-2 text-sm text-zinc-500">{day.status}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SelectedDayCard;