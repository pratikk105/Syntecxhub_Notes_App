import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  // Requirement: Use useState to manage the list of notes 
  const [notes, setNotes] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Requirement: Implement useRef for focusing on the input field 
  const inputRef = useRef(null);

  // Requirement: Store notes in localStorage to persist data 
  // Load notes on initial app start
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('syntecxhub_notes'));
    if (savedNotes) {
      setNotes(savedNotes);
    }
    // Auto-focus the input field when app loads
    inputRef.current.focus();
  }, []);

  // Save notes to localStorage whenever the notes array changes
  useEffect(() => {
    localStorage.setItem('syntecxhub_notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newNote = {
      id: Date.now(),
      text: inputValue,
    };

    setNotes([...notes, newNote]);
    setInputValue(''); // Clear input
    inputRef.current.focus(); // Keep focus after adding
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Syntecxhub Notes</h1>
        <form onSubmit={addNote} className="note-form">
          <input
            ref={inputRef}
            type="text"
            placeholder="Write a new note..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit">Add Note</button>
        </form>
      </header>

      <div className="notes-grid">
        {notes.length === 0 ? (
          <p className="empty-msg">No notes yet. Start typing above!</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="note-card">
              <p>{note.text}</p>
              <button onClick={() => deleteNote(note.id)} className="delete-btn">
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;