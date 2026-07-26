import DashboardLayout from "../components/layout/DashboardLayout";

import TodayCard from "../components/cards/TodayCard";
import CalendarCard from "../components/cards/CalendarCard";
import RecentDays from "../components/cards/RecentDays";
import DeadlineCard from "../components/cards/DeadlineCard";

function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-white">
        Good Evening, Amrit 👋
      </h1>

      <p className="text-zinc-400 mt-2 mb-8">
        Welcome back to StudyOS.
      </p>

      <div className="grid grid-cols-2 gap-6">
        <TodayCard />
        <CalendarCard />
      </div>

      <div className="mt-6">
        <RecentDays />
      </div>

      <div className="mt-6">
        <DeadlineCard />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;