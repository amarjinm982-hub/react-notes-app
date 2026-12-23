function Navbar({ search, setSearch, onAddNote }) {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b bg-white px-6 py-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-3xl">📝</span>
        <h1 className="text-2xl font-bold text-gray-800">Notes App</h1>
      </div>

      <input
        type="text"
        placeholder="Search your notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-yellow-500"
      />

      <button
        onClick={onAddNote}
        className="rounded-lg bg-yellow-500 px-5 py-2 font-semibold text-white hover:bg-yellow-600"
      >
        + New Note
      </button>
    </nav>
  );
}

export default Navbar;