function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { name: "All Notes", value: "all", icon: "📝" },
    { name: "Pinned Notes", value: "pinned", icon: "📌" },
    { name: "Archive", value: "archive", icon: "📥" },
  ];

  return (
    <aside className="w-full border-r border-gray-200 bg-white p-4 md:min-h-screen md:w-64">
      <h2 className="mb-5 px-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
        Menu
      </h2>

      <div className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.value}
            onClick={() => setActiveTab(item.value)}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left ${
              activeTab === item.value
                ? "bg-yellow-100 font-semibold text-yellow-700"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span>{item.icon}</span>
            {item.name}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;