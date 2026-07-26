import Card from "../ui/Card";

function CalendarCard() {
  return (
    <Card className="h-full">
      <h2 className="text-xl font-semibold text-white mb-4">
        Calendar
      </h2>

      <div className="flex items-center justify-center h-56 text-zinc-500">
        Calendar Coming Soon
      </div>
    </Card>
  );
}

export default CalendarCard;