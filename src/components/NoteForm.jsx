import { useState, useEffect, useRef } from "react";

const colors = [
  "#ffffff",
  "#fce8e6",
  "#fef3c7",
  "#fff9c4",
  "#e2f0d9",
  "#dbeafe",
  "#ede9fe",
  "#fce7f3",
];

function NoteForm({ onSave, onClose, editingNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [error, setError] = useState("");

  const editorRef = useRef(null);

  useEffect(() => {
    setTitle(editingNote?.title || "");
    setContent(editingNote?.content || "");
    setTags(editingNote?.tags || "");
    setColor(editingNote?.color || "#ffffff");
    setError("");

    if (editorRef.current) {
      editorRef.current.innerHTML = editingNote?.content || "";
    }
  }, [editingNote]);

  const formatText = (command) => {
    editorRef.current.focus();
    document.execCommand(command, false, null);
    setContent(editorRef.current.innerHTML);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const plainText = editorRef.current.innerText.trim();

    if (!plainText) {
      setError("Content is required.");
      return;
    }

    if (title.trim().length > 100) {
      setError("Title must not exceed 100 characters.");
      return;
    }

    if (plainText.length > 5000) {
      setError("Content must not exceed 5000 characters.");
      return;
    }

    if (tags.trim().length > 100) {
      setError("Tags must not exceed 100 characters.");
      return;
    }

    onSave({
      title: title.trim(),
      content: editorRef.current.innerHTML,
      tags: tags.trim(),
      color,
    });
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
      >
        <h2 className="mb-5 text-xl font-bold">
          {editingNote ? "Edit Note" : "Create Note"}
        </h2>

        <input
          type="text"
          placeholder="Title (optional)"
          maxLength={100}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 w-full rounded-lg border p-3 outline-none focus:border-yellow-500"
        />

        {/* Rich Text Toolbar */}
        <div className="mb-2 flex gap-2 rounded-lg border bg-gray-50 p-2">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => formatText("bold")}
            className="rounded border px-3 py-1 font-bold hover:bg-gray-200"
          >
            B
          </button>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => formatText("italic")}
            className="rounded border px-3 py-1 italic hover:bg-gray-200"
          >
            I
          </button>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => formatText("insertUnorderedList")}
            className="rounded border px-3 py-1 hover:bg-gray-200"
          >
            • List
          </button>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => formatText("insertOrderedList")}
            className="rounded border px-3 py-1 hover:bg-gray-200"
          >
            1. List
          </button>
        </div>

        {/* Text Editor */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={() => setContent(editorRef.current.innerHTML)}
          data-placeholder="Write your note..."
          className="mb-2 min-h-36 w-full rounded-lg border p-3 outline-none focus:border-yellow-500"
        />

        <p className="mb-4 text-right text-xs text-gray-500">
          {editorRef.current?.innerText?.length || 0}/5000 characters
        </p>

        <input
          type="text"
          placeholder="Tags / Categories (optional)"
          maxLength={100}
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="mb-5 w-full rounded-lg border p-3 outline-none focus:border-yellow-500"
        />

        {/* Color Picker */}
        <div className="mb-5">
          <p className="mb-3 text-sm font-medium text-gray-700">
            Note Background
          </p>

          <div className="flex flex-wrap gap-3">
            {colors.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setColor(item)}
                style={{ backgroundColor: item }}
                className={`h-9 w-9 rounded-full border-2 ${
                  color === item
                    ? "border-gray-800 ring-2 ring-yellow-400"
                    : "border-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border px-5 py-2 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-yellow-500 px-5 py-2 font-semibold text-white hover:bg-yellow-600"
          >
            {editingNote ? "Update Note" : "Save Note"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NoteForm;