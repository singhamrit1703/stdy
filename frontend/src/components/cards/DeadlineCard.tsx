import Card from "../ui/Card";
import Button from "../ui/Button";

function DeadlineCard() {
  return (
    <Card
      title="Upcoming Deadlines"
      subtitle="Stay on top of your work"
    >
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950">
          <span className="text-2xl">🎯</span>
        </div>

        <h3 className="text-lg font-semibold text-white">
          No Upcoming Deadlines
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
          Great job! You don't have any upcoming deadlines. Create one to keep
          track of assignments, exams and personal goals.
        </p>

        <Button
          variant="secondary"
          className="mt-6"
        >
          Add Deadline
        </Button>
      </div>
    </Card>
  );
}

export default DeadlineCard;