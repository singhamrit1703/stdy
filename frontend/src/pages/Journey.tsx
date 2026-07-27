import { useEffect, useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";

import JourneyHeader from "../components/journey/JourneyHeader";
import CreateDayModal from "../components/journey/CreateDayModal";
import MainCalendar from "../components/journey/MainCalendar";
import SelectedDayCard from "../components/journey/SelectedDayCard";

import {
  createDay,
  getAllDays,
  type Day,
} from "../services/dayService";

function Journey() {
  const [days, setDays] = useState<Day[]>([]);
  const [selectedDay, setSelectedDay] = useState<Day | null>(null);
  const [open, setOpen] = useState(false);

  async function loadDays() {
    try {
      const data = await getAllDays();

      setDays(data);

      setSelectedDay((prev) => {
        if (prev) {
          const updated = data.find((d) => d.id === prev.id);
          return updated ?? prev;
        }

        return data.length > 0 ? data[0] : null;
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleCreate(title: string) {
    try {
      await createDay(title);

      await loadDays();

      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadDays();
  }, []);

  return (
    <DashboardLayout>
      <JourneyHeader
        onCreate={() => setOpen(true)}
      />

      <CreateDayModal
        open={open}
        onClose={() => setOpen(false)}
        onCreate={handleCreate}
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <SelectedDayCard
            day={selectedDay}
          />
        </div>

        <div className="col-span-8">
          <MainCalendar
            days={days}
            selectedDay={selectedDay}
            onSelect={setSelectedDay}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Journey;