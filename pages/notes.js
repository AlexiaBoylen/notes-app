import { useState } from "react";
import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

export default function NotesPage() {
    // useState stores the list of notes in the application
  const [notes, setNotes] = useState([]);
    // Function to add a new note to the list
  const addNote = (text) => {
    setNotes([...notes, { id: Date.now(), text }]);
  };
    // Function to delete a note from the list
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div>
      <Navbar />
      <h1>My Notes</h1>
      <NoteForm addNote={addNote} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
}