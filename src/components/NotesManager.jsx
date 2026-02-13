import { useState } from "react";

function NotesManager({ initialNotes }) {

  const [notes, setNotes] = useState(initialNotes);
  const [newNote, setNewNote] = useState("");

  const addNote = () => {
    const value = parseFloat(newNote);

    if (value >= 0 && value <= 20) {
      setNotes([...notes, value]);
      setNewNote("");
    }
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  const average =
    notes.length > 0
      ? (notes.reduce((a, b) => a + b, 0) / notes.length).toFixed(2)
      : 0;

  return (
    <div>
      <input
        type="number"
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
      />
      <button onClick={addNote}>Ajouter</button>

      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            {note}
            <button onClick={() => deleteNote(index)}>Supprimer</button>
          </li>
        ))}
      </ul>

      <h3>Moyenne: {average}</h3>
    </div>
  );
}

export default NotesManager;
