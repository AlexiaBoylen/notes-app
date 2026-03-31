import { useState } from "react";

export default function NoteForm({ addNote }) {
    // Stores users input fromthe form
  const [input, setInput] = useState("");
    // Handles form submission to add a new note
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page refresh on form submission

    if (!input.trim()) return; // Prevents adding empty notes

    addNote(input); // Call function from the parent component to add the note
    setInput(""); // Clears the input field after adding a note
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Write a note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}