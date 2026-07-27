import Button from "../ui/Button";

interface JourneyHeaderProps {
  onCreate: () => void;
}

function JourneyHeader({
  onCreate,
}: JourneyHeaderProps) {
  return (
    <div className="mb-8 flex items-center justify-between">

      <div>

        <h1 className="text-4xl font-bold text-white">
          Journey
        </h1>

        <p className="mt-2 text-zinc-500">
          Every study day in one place.
        </p>

      </div>

      <Button onClick={onCreate}>
        + New Day
      </Button>

    </div>
  );
}

export default JourneyHeader;