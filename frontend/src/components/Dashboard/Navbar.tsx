const Navbar = () => {
  return (
    <div className="flex h-16 items-center justify-between border-b px-6">
      <h1 className="text-2xl font-bold">
        StudyOS
      </h1>

      <button className="rounded bg-red-500 px-4 py-2 text-white">
        Logout
      </button>
    </div>
  );
};

export default Navbar;