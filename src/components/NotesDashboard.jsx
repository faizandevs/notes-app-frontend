// src/components/NotesDashboard.jsx
import { useEffect, useState } from "react";
import { fetchNotes, createNote, updateNote, deleteNote } from "../api";

function NotesDashboard({ setAuth }) {
  const [notes, setNotes] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const res = await fetchNotes();
      setNotes(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch notes (maybe token expired). Please login again.");
      setAuth(false);
    }
  };

  const handleCreate = async () => {
    if (!newTitle.trim()) return;
    await createNote({ title: newTitle, description: newDesc });
    setNewTitle("");
    setNewDesc("");
    loadNotes();
  };

  const handleUpdate = async (id, title, description) => {
    const updatedTitle = prompt("Edit title:", title);
    const updatedDesc = prompt("Edit description:", description);
    if (updatedTitle || updatedDesc) {
      await updateNote(id, { title: updatedTitle, description: updatedDesc });
      loadNotes();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this note?")) {
      await deleteNote(id);
      loadNotes();
    }
  };

  return (
    <div className="notes-container">
      <h2>Your Notes</h2>
      <div className="create-note">
        <input
          type="text"
          placeholder="Title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={newDesc}
          onChange={(e) => setNewDesc(e.target.value)}
        />
        <button onClick={handleCreate}>Add</button>
      </div>
      <ul>
        {notes.map((n) => (
          <li key={n.id}>
            <strong>{n.title}</strong> - {n.description} ({n.sentiment})
            <button onClick={() => handleUpdate(n.id, n.title, n.description)}>
              ✏️
            </button>
            <button onClick={() => handleDelete(n.id)}>🗑️</button>
          </li>
        ))}
      </ul>
      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("token");
          setAuth(false);
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default NotesDashboard;
