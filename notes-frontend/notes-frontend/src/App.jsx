import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:3000/api/notes";

  // 🔐 LOGIN
  const login = async () => {
    try {
      const res = await axios.post("http://localhost:3000/api/users/login", {
        email: title,
        password: content
      });

      localStorage.setItem("token", res.data.token);
      alert("Login successful");

      fetchNotes(); // load notes after login
    } catch (error) {
      alert("Login failed");
    }
  };

  // 📥 FETCH NOTES
  const fetchNotes = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(API, {
      headers: {
        Authorization: token
      }
    });

    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ➕ ADD / UPDATE NOTE
  const addNote = async () => {
    const token = localStorage.getItem("token");

    if (editId) {
      await axios.put(`${API}/${editId}`, { title, content }, {
        headers: { Authorization: token }
      });
      setEditId(null);
    } else {
      await axios.post(API, { title, content }, {
        headers: { Authorization: token }
      });
    }

    setTitle("");
    setContent("");
    fetchNotes();
  };

  // ❌ DELETE NOTE
  const deleteNote = async (id) => {
    const token = localStorage.getItem("token");

    await axios.delete(`${API}/${id}`, {
      headers: { Authorization: token }
    });

    fetchNotes();
  };

  // ✏️ START EDIT
  const startEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notes App</h2>

      <input
        placeholder="Email / Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Password / Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br /><br />

      <button onClick={addNote}>
        {editId ? "Update Note" : "Add Note"}
      </button>

      <button onClick={login}>Login</button>

      <hr />

      {notes.map((note) => (
        <div key={note._id}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>

          <button onClick={() => deleteNote(note._id)}>Delete</button>
          <button onClick={() => startEdit(note)}>Edit</button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;