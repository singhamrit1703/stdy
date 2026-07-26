import Card from "../ui/Card";

function DeadlineCard() {
  return (
    <Card>
      <h2 className="text-xl font-semibold text-white mb-4">
        Upcoming Deadlines
      </h2>

      <p className="text-zinc-500">
        No deadlines yet.
      </p>
    </Card>
  );
}

export default DeadlineCard;