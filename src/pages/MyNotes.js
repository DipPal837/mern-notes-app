import React, { useState, useEffect } from "react";
import API from "../api/axiosConfig";
import NoteCard from "../components/NoteCard";

const MyNotes = () => {
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const fetchNotes = async () => {
        const { data } = await API.get("/notes");
        setNotes(data);
    };

    const handleAddNote = async (e) => {
        e.preventDefault();
        await API.post("/notes", { title, content });
        setTitle("");
        setContent("");
        fetchNotes();
    };

    const handleDelete = async (id) => {
        await API.delete(`/notes/${id}`);
        fetchNotes();
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    return (
        <div className="notes-page">
            <h2>My Notes</h2>
            <form onSubmit={handleAddNote} className="note-form">
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
                <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" required />
                <button type="submit">Add Note</button>
            </form>

            <div className="notes-grid">
                {notes.map((n) => (
                    <NoteCard key={n._id} note={n} onDelete={() => handleDelete(n._id)} />
                ))}
            </div>
        </div>
    );
};

export default MyNotes;
