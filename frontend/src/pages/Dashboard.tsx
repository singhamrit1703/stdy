import { useEffect, useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";

import TodayCard from "../components/cards/TodayCard";
import RecentDays from "../components/cards/RecentDays";
import DeadlineCard from "../components/cards/DeadlineCard";
import StreakCard from "../components/cards/StreakCard";
import MiniCalendarCard from "../components/cards/MiniCalendarCard";
import ProjectGrid from "../components/Dashboard/ProjectGrid";

import { createDay, getAllDays, type Day } from "../services/dayService";
import { calculateStreak } from "../utils/streak";

function Dashboard() {
  const [days, setDays] = useState<Day[]>([]);

  useEffect(() => {
    async function init() {
      try {
        await createDay(); // no-ops if today's Day already exists
        const data = await getAllDays();
        setDays(data);
      } catch (error) {
        console.error(error);
      }
    }
    init();
  }, []);

  const today = new Date();

  const greeting =
    today.getHours() < 12
      ? "Good Morning"
      : today.getHours() < 18
      ? "Good Afternoon"
      : "Good Evening";

  const date = today.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const streak = calculateStreak(days);

  return (
    <DashboardLayout>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">
            {greeting}, Amrit
          </h1>
          <p className="mt-2 text-zinc-500">{date}</p>
        </div>

        <StreakCard streak={streak} />
      </div>

      <div className="mb-6">
        <TodayCard days={days} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-7">
          <RecentDays days={days} />
        </div>

        <div className="col-span-5 space-y-6">
          <MiniCalendarCard days={days} />
          <DeadlineCard />
        </div>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-white">Projects</h2>
        <ProjectGrid />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;