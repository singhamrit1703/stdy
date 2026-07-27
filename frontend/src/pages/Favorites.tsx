import DashboardLayout from "../components/layout/DashboardLayout";

function Favorites() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-white">
        Favorites
      </h1>

      <p className="mt-2 text-zinc-500">
        Your favorite files.
      </p>
    </DashboardLayout>
  );
}

export default Favorites;