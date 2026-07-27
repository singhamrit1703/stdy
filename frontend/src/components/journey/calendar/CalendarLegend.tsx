function CalendarLegend() {
  return (
    <div className="mt-8 flex flex-wrap gap-6 text-sm">

      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full bg-green-500" />
        <span className="text-zinc-400">
          Completed
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full bg-orange-500" />
        <span className="text-zinc-400">
          Active
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <span className="text-zinc-400">
          Incomplete
        </span>
      </div>

      <div className="flex items-center gap-2">
        <div className="h-3 w-3 rounded-full bg-blue-500" />
        <span className="text-zinc-400">
          Today
        </span>
      </div>

    </div>
  );
}

export default CalendarLegend;