// frontend/src/pages/NotesDashboard.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const NotesDashboard = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [currentNote, setCurrentNote] = useState({ title: '', content: '', id: null });

    const navigate = useNavigate();
    const username = localStorage.getItem('username') || 'User';

    // --- READ OPERATION (Fetch Notes) ---
    const fetchNotes = async () => {
        try {
            const res = await api.get('/notes');
            setNotes(res.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch notes. Please log in again.');
            setLoading(false);
            // Agar token expire ho gaya ho toh logout kar do
            if (err.response && err.response.status === 401) {
                handleLogout();
            }
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []); // Component load hone par notes fetch karo

    // --- LOGOUT ---
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/login');
    };

    // --- CREATE/UPDATE: Form Submit Handler ---
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const noteData = { title: currentNote.title, content: currentNote.content };

        try {
            let res;
            if (isEditing) {
                // PATCH: Update Note
                res = await api.patch(`/notes/${currentNote.id}`, noteData);
            } else {
                // POST: Create New Note
                res = await api.post('/notes', noteData);
            }

            // Notes list ko update karo
            fetchNotes(); 
            // Form ko reset karo
            setCurrentNote({ title: '', content: '', id: null });
            setIsEditing(false);

        } catch (err) {
            setError('Error saving note.');
            console.error(err);
        }
    };

    // --- EDIT: Set form for editing ---
    const handleEditClick = (note) => {
        setCurrentNote({ title: note.title, content: note.content, id: note._id });
        setIsEditing(true);
    };
    
    // --- DELETE OPERATION ---
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            try {
                await api.delete(`/notes/${id}`);
                // Delete hone ke baad list se hata do
                setNotes(notes.filter(note => note._id !== id));
            } catch (err) {
                setError('Error deleting note.');
                console.error(err);
            }
        }
    };

    if (loading) return <h1>Loading Notes...</h1>;

    return (
        <div className="dashboard-container">
            <header className="header">
                <h2>👋 Welcome, {username}!</h2>
                <button onClick={handleLogout} className="logout-btn">
                    Logout
                </button>
            </header>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* --- Notes Form (Add/Edit) --- */}
            <div className="note-form-section">
                <h3>{isEditing ? 'Edit Note' : 'Add New Note'}</h3>
                <form onSubmit={handleFormSubmit} className="note-form">
                    <input
                        type="text"
                        placeholder="Title"
                        value={currentNote.title}
                        onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                        required
                    />
                    <textarea
                        placeholder="Content"
                        rows="5"
                        value={currentNote.content}
                        onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                        required
                    ></textarea>
                    <button type="submit">
                        {isEditing ? 'Save Changes' : 'Create Note'}
                    </button>
                    {isEditing && (
                        <button 
                            type="button" 
                            onClick={() => {
                                setIsEditing(false);
                                setCurrentNote({ title: '', content: '', id: null });
                            }} 
                            className="cancel-btn"
                        >
                            Cancel Edit
                        </button>
                    )}
                </form>
            </div>

            {/* --- Notes List --- */}
            <div className="notes-list-section">
                <h3>Your Notes ({notes.length})</h3>
                <div className="notes-grid">
                    {notes.length > 0 ? (
                        notes.map(note => (
                            <div key={note._id} className="note-item">
                                <h4>{note.title}</h4>
                                <p>{note.content}</p>
                                <small>Created: {new Date(note.date).toLocaleDateString()}</small>
                                <div className="note-actions">
                                    <button onClick={() => handleEditClick(note)} className="edit-btn">Edit</button>
                                    <button onClick={() => handleDelete(note._id)} className="delete-btn">Delete</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No notes found. Create your first note!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NotesDashboard;