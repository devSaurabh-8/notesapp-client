function NoteCard({ note, onDelete, onEdit, onView }) {

    return (
        <div className="note-card">

            <h3>{note.title}</h3>
            <p>
                {note.content.substring(0, 60)}
            </p>

            <div className="card-buttons">
                <button onClick={() => onView(note)}>View</button>
                <button onClick={() => onEdit(note)}>Edit</button>
                <button onClick={() => onDelete(note._id)}>Delete</button>
            </div>

        </div>
    );
}

export default NoteCard;