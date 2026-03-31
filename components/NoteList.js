import NoteItem from "./NoteItem";

export default function NoteList({ notes, deleteNote }) {
    // If there are no notes, display a message to the user
  if (notes.length === 0) {
    return <p>No notes yet 😢</p>;
  }

  return (
    <div>
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} deleteNote={deleteNote} />
      ))}
    </div>
  );
}