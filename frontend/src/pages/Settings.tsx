import DashboardLayout from "../components/layout/DashboardLayout";

function Settings() {
  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-white">
        Settings
      </h1>

      <p className="mt-2 text-zinc-500">
        Application settings.
      </p>
    </DashboardLayout>
  );
}

export default Settings;