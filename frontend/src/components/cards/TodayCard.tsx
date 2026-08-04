import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";

import Card from "../ui/Card";
import Button from "../ui/Button";
import api from "../../api/axios";

import type { Day } from "../../services/dayService";
import { getDayActivity } from "../../services/dayService";

interface TodayCardProps {
  days: Day[];
}

function toLocalDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function TodayCard({ days }: TodayCardProps) {
  const navigate = useNavigate();
  const [defaultProjectId, setDefaultProjectId] = useState<string | null>(null);
  const [fileCount, setFileCount] = useState(0);
  const [folderCount, setFolderCount] = useState(0);

  useEffect(() => {
    api
      .get("/users/me")
      .then((res) => setDefaultProjectId(res.data.data.defaultProjectId))
      .catch(console.error);
  }, []);

  const todayDay = useMemo(() => {
    const today = new Date();
    return days.find((day) => {
      const date = new Date(day.date);
      return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    });
  }, [days]);

  useEffect(() => {
    if (!todayDay) return;

    const dateStr = toLocalDateStr(new Date(todayDay.date));

    getDayActivity(dateStr)
      .then((activity) => {
        const group = defaultProjectId
          ? activity.find((g) => g.project.id === defaultProjectId)
          : activity[0];

        if (!group) {
          setFileCount(0);
          setFolderCount(0);
          return;
        }

        const totalFiles = group.folders.reduce(
          (sum, f) => sum + f.files.length,
          0
        );
        setFileCount(totalFiles);
        setFolderCount(group.folders.length);
      })
      .catch(console.error);
  }, [todayDay, defaultProjectId]);

  function handleContinue() {
    if (defaultProjectId) {
      navigate(`/workspace/${defaultProjectId}`);
    } else {
      navigate("/journey");
    }
  }

  return (
    <Card title="Today's Day" subtitle="Continue where you left off">
      {!todayDay ? (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-white">No Study Day</h1>
            <p className="mt-2 text-zinc-400">
              No study day is scheduled for today.
            </p>
          </div>

          <Button onClick={() => navigate("/journey")}>Open Journey</Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Day {todayDay.dayNumber}
            </h1>

            <p className="mt-2 text-lg text-zinc-300">{todayDay.title}</p>

            <p className="mt-1 text-sm text-zinc-500">
              {new Date(todayDay.date).toLocaleDateString()}
              {todayDay.studyTime > 0 && ` · ${todayDay.studyTime}m studied`}
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              <FileText size={14} />
              {fileCount} {fileCount === 1 ? "file" : "files"}
            </span>
            <span>
              {folderCount} {folderCount === 1 ? "folder" : "folders"}
            </span>
          </div>

              {todayDay.topics.length > 0 && (
      <div className="flex flex-wrap gap-1.5">
        {todayDay.topics.map((topic) => (
          <span
            key={topic}
            className="rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300"
          >
            {topic}
          </span>
        ))}
      </div>
    )}

          <div className="flex items-center gap-3">
            <span
              className={`h-3 w-3 rounded-full ${
                todayDay.status === "COMPLETED"
                  ? "bg-green-500"
                  : todayDay.status === "ACTIVE"
                  ? "bg-blue-500"
                  : "bg-red-500"
              }`}
            />
            <p className="text-sm text-zinc-400">{todayDay.status}</p>
          </div>

          <Button onClick={handleContinue}>Continue</Button>
        </div>
      )}
    </Card>
  );
}

export default TodayCard;