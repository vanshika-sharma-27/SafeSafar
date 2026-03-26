const Navbar = () => {
  return (
    <div className="h-14 bg-white shadow flex items-center justify-between px-4">

      <h1 className="text-lg font-semibold text-blue-600">
        SafeSafar
      </h1>

      <button className="text-sm bg-gray-100 px-3 py-1 rounded">
        Profile
      </button>

    </div>
  );
};

export default Navbar;