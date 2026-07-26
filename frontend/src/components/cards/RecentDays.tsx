import Card from "../ui/Card";

const days = [
  "Day 5",
  "Day 4",
  "Day 3",
  "Day 2",
];

function RecentDays() {
  return (
    <Card>
      <h2 className="text-xl font-semibold text-white mb-5">
        Recent Days
      </h2>

      <div className="space-y-3">
        {days.map((day) => (
          <div
            key={day}
            className="bg-zinc-800 rounded-xl px-4 py-3 text-white hover:bg-zinc-700 cursor-pointer transition"
          >
            {day}
          </div>
        ))}
      </div>
    </Card>
  );
}

export default RecentDays;