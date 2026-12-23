import { useState } from "react";
import { NotesProvider, useNotes } from "./context/NotesContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import NoteForm from "./components/NoteForm";
import NoteGrid from "./components/NoteGrid";

function NotesDashboard() {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    archiveNote,
    pinNote,
  } = useNotes();

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [sortBy, setSortBy] = useState("newest");
  const [view, setView] = useState("grid");
  const [selectedNotes, setSelectedNotes] = useState([]);

  const handleSave = (noteData) => {
    const getText = (html) => {
      const element = document.createElement("div");
      element.innerHTML = html;
      return element.innerText.trim().toLowerCase();
    };

    const duplicate = notes.some(
      (note) =>
        note.id !== editingNote?.id &&
        note.title.trim().toLowerCase() ===
          noteData.title.trim().toLowerCase() &&
        getText(note.content) === getText(noteData.content)
    );

    if (duplicate) {
      alert("This note already exists.");
      return;
    }

    if (editingNote) {
      updateNote(editingNote.id, noteData);
    } else {
      addNote(noteData);
    }

    setShowForm(false);
    setEditingNote(null);
  };

  const handleAddNote = () => {
    setEditingNote(null);
    setShowForm(true);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      deleteNote(id);
      setSelectedNotes((prev) => prev.filter((item) => item !== id));
    }
  };

  const handleSelect = (id) => {
    setSelectedNotes((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedNotes.length === filteredNotes.length) {
      setSelectedNotes([]);
    } else {
      setSelectedNotes(filteredNotes.map((note) => note.id));
    }
  };

  const handleBulkDelete = () => {
    if (
      window.confirm(
        `Are you sure you want to delete ${selectedNotes.length} notes?`
      )
    ) {
      selectedNotes.forEach((id) => deleteNote(id));
      setSelectedNotes([]);
    }
  };

  let filteredNotes = notes.filter((note) => {
    if (activeTab === "archive") return note.archived;
    if (activeTab === "pinned") return note.pinned && !note.archived;
    return !note.archived;
  });

  filteredNotes = filteredNotes.filter((note) => {
    const searchText = search.toLowerCase();

    const element = document.createElement("div");
    element.innerHTML = note.content;
    const plainContent = element.innerText || "";

    return (
      note.title.toLowerCase().includes(searchText) ||
      plainContent.toLowerCase().includes(searchText) ||
      (note.tags || "").toLowerCase().includes(searchText)
    );
  });

  filteredNotes.sort((a, b) => {
    if (sortBy === "oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }

    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "color") {
      return a.color.localeCompare(b.color);
    }

    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        search={search}
        setSearch={setSearch}
        onAddNote={handleAddNote}
      />

      <div className="flex flex-col md:flex-row">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="flex-1 p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {activeTab === "archive"
                ? "Archived Notes"
                : activeTab === "pinned"
                  ? "Pinned Notes"
                  : "All Notes"}
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border bg-white px-3 py-2"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Sort by Title</option>
                <option value="color">Sort by Color</option>
              </select>

              <button
                onClick={() => setView("grid")}
                className={`rounded-lg px-3 py-2 ${
                  view === "grid"
                    ? "bg-yellow-500 text-white"
                    : "border bg-white"
                }`}
              >
                Grid
              </button>

              <button
                onClick={() => setView("list")}
                className={`rounded-lg px-3 py-2 ${
                  view === "list"
                    ? "bg-yellow-500 text-white"
                    : "border bg-white"
                }`}
              >
                List
              </button>
            </div>
          </div>

          {filteredNotes.length > 0 && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={
                    filteredNotes.length > 0 &&
                    filteredNotes.every((note) =>
                      selectedNotes.includes(note.id)
                    )
                  }
                  onChange={handleSelectAll}
                />
                Select All
              </label>

              {selectedNotes.length > 0 && (
                <button
                  onClick={handleBulkDelete}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Delete Selected ({selectedNotes.length})
                </button>
              )}
            </div>
          )}

          <NoteGrid
            notes={filteredNotes}
            search={search}
            view={view}
            selectedNotes={selectedNotes}
            onSelect={handleSelect}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onArchive={archiveNote}
            onPin={pinNote}
          />
        </main>
      </div>

      {showForm && (
        <NoteForm
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditingNote(null);
          }}
          editingNote={editingNote}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <NotesProvider>
      <NotesDashboard />
    </NotesProvider>
  );
}

export default App;