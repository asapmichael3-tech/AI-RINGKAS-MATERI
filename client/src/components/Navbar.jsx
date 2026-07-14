function Navbar() {
  return (
    <header className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-white">
          🎓 AI Academic Assistant
        </h1>

        <div className="flex items-center gap-2 text-white">
          <span className="w-3 h-3 bg-green-400 rounded-full"></span>
          <span>Online</span>
        </div>

      </div>
    </header>
  );
}

export default Navbar;