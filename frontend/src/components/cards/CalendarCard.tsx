import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

import Card from "../ui/Card";

import type { Day } from "../../services/dayService";

interface CalendarCardProps {
  days: Day[];
}

function CalendarCard({
  days,
}: CalendarCardProps) {
  const events = days.map((day) => ({
    id: day.id,
    title: `Day ${day.dayNumber}`,
    date: new Date(day.date).toISOString().split("T")[0],
    backgroundColor:
      day.status === "COMPLETED"
        ? "#22c55e"
        : day.status === "ACTIVE"
        ? "#3b82f6"
        : "#ef4444",
    borderColor:
      day.status === "COMPLETED"
        ? "#22c55e"
        : day.status === "ACTIVE"
        ? "#3b82f6"
        : "#ef4444",
  }));

  return (
    <Card
      title="Calendar"
      subtitle="Study Schedule"
    >
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next",
          center: "title",
          right: "today",
        }}
        height="auto"
        events={events}
        editable={false}
        selectable
        eventDisplay="block"
        dayMaxEvents={2}
        fixedWeekCount={false}
      />
    </Card>
  );
}

export default CalendarCard;