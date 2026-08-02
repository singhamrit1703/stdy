import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";
import Card from "../ui/Card";
import Button from "../ui/Button";

import type { Day } from "../../services/dayService";

interface TodayCardProps {
  days: Day[];
}

function TodayCard({ days }: TodayCardProps) {
  const navigate = useNavigate();
  const [defaultProjectId, setDefaultProjectId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch users default project
  useEffect(() => {
    api
      .get("/users/me")
      .then((res) => {
        setDefaultProjectId(res.data.data.defaultProjectId);
      })
      .catch((err) => {
        console.error("Failed to fetch default project:", err);
        setDefaultProjectId(null);
      })
      .finally(() => setLoading(false));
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

  // Navigate to workspace if default project exists, otherwise fallback to Journey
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
            <h1 className="text-3xl font-bold text-white">
              No Study Day
            </h1>

            <p className="mt-2 text-zinc-400">
              No study day is scheduled for today.
            </p>
          </div>

          <Button onClick={handleContinue}>
            Open Journey
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Day {todayDay.dayNumber}
            </h1>

            <p className="mt-2 text-lg text-zinc-300">
              {todayDay.title}
            </p>

            <p className="mt-1 text-sm text-zinc-500">
              {new Date(todayDay.date).toLocaleDateString()}
            </p>
          </div>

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

            <p className="text-sm text-zinc-400">
              {todayDay.status}
            </p>
          </div>

          <Button onClick={handleContinue}>
            Continue
          </Button>
        </div>
      )}
    </Card>
  );
}

export default TodayCard;