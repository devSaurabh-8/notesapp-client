import { useEffect, useState } from "react";

import "./App.css";

import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import Loader from "./components/Loader";

import {getNotes, createNote, updateNote, deleteNote,} from "./services/noteService";



function App() {

    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingNote, setEditingNote] = useState(null);
    const [selectedNote, setSelectedNote] = useState(null);


    const fetchAllNotes = async () => {
        try {
            setLoading(true);
            const data = await getNotes();
            setNotes(data);
            setError("");

        } catch (error) {
            setError("Failed to fetch notes");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllNotes();
    }, []);



    const handleSubmit = async (noteData) => {
    try {
        if (editingNote) {
            const updatedNote = await updateNote(editingNote._id, noteData);

            if (selectedNote && selectedNote._id === editingNote._id) {
                setSelectedNote(updatedNote);
            }
            setEditingNote(null);

        } else {
            await createNote(noteData);
        }
        fetchAllNotes();
        setError(" ");
    } catch (error) {
        setError("Something went wrong");
    }
};


   const handleDelete = async (id) => {
    try {

        await deleteNote(id);
        if (selectedNote && selectedNote._id === id) {
            setSelectedNote(null);
        }
        fetchAllNotes();
    } catch (error) {
        setError("Failed to delete note");
    }
};

    const handleEdit = (note) => {
        setEditingNote(note);
    };


    const handleView = (note) => {
        setSelectedNote(note);
    };


    return (
        <div className="app-container">

            <h1>Notes App</h1>

            <p className="subtitle">Manage your notes easily</p>

            <NoteForm onSubmit={handleSubmit} editingNote={editingNote}/>
            {
            loading && <Loader />
            }
            {
            error && (
                <p className="error-message">
                    {error}
                </p>
            )}



            <div className="notes-container">

                {notes.length > 0 ? (

                    notes.map((note) => (
                        <NoteCard key={note._id} note={note} onDelete={handleDelete} onEdit={handleEdit} onView={handleView} />
                    ))
                ) : (
                    !loading && (
                        <p>No notes available</p>
                    )
                )}
            </div>

            {selectedNote && (

                <div className="view-note">
                    <h2>Selected Note</h2>
                    <h3>{selectedNote.title}</h3>
                    <p>{selectedNote.content}</p>
                </div>
            )}
        </div>
    );
}

export default App;