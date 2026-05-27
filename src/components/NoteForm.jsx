import { useEffect, useState } from "react";

function NoteForm({ onSubmit, editingNote }) {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");



    useEffect(() => {
        
        if (editingNote) {
            setTitle(editingNote.title);
            setContent(editingNote.content);
        }

    }, [editingNote]);



    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !content) {
            return;
        }

        onSubmit({
            title,
            content,
        });

        setTitle("");
        setContent("");
    };



    return (
        <form className="note-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Enter note content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            <button type="submit">
                {editingNote ? "Update Note" : "Add Note"}
            </button>

        </form>
    );
}

export default NoteForm;