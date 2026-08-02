import { useEffect, useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";

import JourneyHeader from "../components/journey/JourneyHeader";
import MainCalendar from "../components/journey/MainCalendar";
import SelectedDayCard from "../components/journey/SelectedDayCard";

import { createDay, getAllDays, type Day } from "../services/dayService";

function Journey() {
  const [days, setDays] = useState<Day[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  async function loadDays() {
    try {
      const data = await getAllDays();
      setDays(data);
    } catch (error) {
      console.error(error);
    }
  }

  // ✅ Auto-create day on mount (no-op if today's day already exists)
  useEffect(() => {
    createDay().catch(console.error);
    loadDays();
  }, []);

  // Find the Day record matching the selected date, if one exists
  const matchingDay =
    days.find((d) => {
      const date = new Date(d.date);
      return (
        date.getDate() === selectedDate.getDate() &&
        date.getMonth() === selectedDate.getMonth() &&
        date.getFullYear() === selectedDate.getFullYear()
      );
    }) ?? null;

  return (
    <DashboardLayout>
      <JourneyHeader />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <SelectedDayCard date={selectedDate} day={matchingDay} />
        </div>

        <div className="col-span-8">
          <MainCalendar
            days={days}
            selectedDate={selectedDate}
            onSelect={setSelectedDate}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Journey;