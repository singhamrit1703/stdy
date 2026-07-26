import Card from "../ui/Card";

function TodayCard() {
  return (
    <Card>
      <h2 className="text-xl font-semibold text-white">
        Today's Day
      </h2>

      <div className="mt-5 space-y-2">
        <p className="text-3xl font-bold text-blue-500">
          Day 1
        </p>

        <p className="text-zinc-300">
          Data Structures & Algorithms
        </p>

        <p className="text-zinc-500">
          26 July 2026
        </p>
      </div>
    </Card>
  );
}

export default TodayCard;