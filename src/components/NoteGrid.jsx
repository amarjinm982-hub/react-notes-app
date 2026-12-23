function NoteGrid({
  notes,
  search,
  view,
  selectedNotes,
  onSelect,
  onEdit,
  onDelete,
  onArchive,
  onPin,
}) {
  if (notes.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mb-4 text-5xl">📝</div>

        <h2 className="mb-2 text-xl font-semibold text-gray-700">
          {search ? "No notes found" : "No notes yet"}
        </h2>

        <p className="text-sm text-gray-500">
          {search
            ? "Try searching with a different keyword."
            : "Create your first note to get started."}
        </p>
      </div>
    );
  }

  return (
    <div
      className={
        view === "grid"
          ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          : "flex flex-col gap-4"
      }
    >
      {notes.map((note) => (
        <div
          key={note.id}
          style={{ backgroundColor: note.color }}
          className="rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedNotes.includes(note.id)}
                onChange={() => onSelect(note.id)}
              />

              <h3 className="break-words text-lg font-semibold">
                {note.title || "Untitled"}
              </h3>
            </div>

            <button
              onClick={() => onPin(note.id)}
              title={note.pinned ? "Unpin note" : "Pin note"}
            >
              {note.pinned ? "📌" : "📍"}
            </button>
          </div>

          <div
            className="break-words text-sm text-gray-700"
            dangerouslySetInnerHTML={{ __html: note.content }}
          />

          {note.tags && (
            <span className="mt-3 inline-block rounded-full bg-white/70 px-3 py-1 text-xs">
              #{note.tags}
            </span>
          )}

          <div className="mt-4 border-t border-black/10 pt-3">
            <p className="text-xs text-gray-500">
              Created: {new Date(note.createdAt).toLocaleString()}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Updated: {new Date(note.updatedAt).toLocaleString()}
            </p>

            <div className="mt-4 flex flex-wrap justify-end gap-4">
              <button
                onClick={() => onEdit(note)}
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Edit
              </button>

              <button
                onClick={() => onArchive(note.id)}
                className="text-sm font-medium text-gray-600 hover:underline"
              >
                {note.archived ? "Unarchive" : "Archive"}
              </button>

              <button
                onClick={() => onDelete(note.id)}
                className="text-sm font-medium text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NoteGrid;