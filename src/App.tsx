import React, { useEffect, useState } from 'react';
import './App.css';
import * as notesApi from './api/notesApi';

type Note = { id: string; title: string; content?: string };

function App(): JSX.Element {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fetchedNote, setFetchedNote] = useState<Note | null>(null);
  const [idToFetch, setIdToFetch] = useState('');

  useEffect(() => {
    loadNotes();
  }, []);

  async function loadNotes() {
    setLoading(true);
    setError(null);
    try {
      const data = await notesApi.getNotes();
      setNotes(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return setError('Title is required');
    setError(null);
    try {
      if (editingId) {
        const updated = await notesApi.updateNote(editingId, { title, content });
        setNotes((s) => s.map((n) => (n.id === updated.id ? updated : n)));
        setEditingId(null);
      } else {
        const created = await notesApi.createNote({ title, content });
        setNotes((s) => [created, ...s]);
      }
      setTitle('');
      setContent('');
    } catch (err: any) {
      setError(err?.message || 'Failed to save note');
    }
  }

  function startEdit(n: Note) {
    setEditingId(n.id);
    setTitle(n.title);
    setContent(n.content ?? '');
  }

  async function handleDelete(id: string) {
    // eslint-disable-next-line no-restricted-globals
    if (!confirm('Delete this note?')) return;
    try {
      await notesApi.deleteNote(id);
      setNotes((s) => s.filter((n) => n.id !== id));
    } catch (err: any) {
      setError(err?.message || 'Failed to delete note');
    }
  }

  async function fetchNoteById(id: string) {
    setError(null);
    try {
      const note = await notesApi.getNote(id);
      setFetchedNote(note);
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch note');
      setFetchedNote(null);
    }
  }

  return (
    <div className="App container">
      <h1>Notes</h1>
      <div className="toolbar" style={{ marginBottom: 12 }}>
        <button className="btn primary" onClick={loadNotes} disabled={loading}>Refresh</button>
        <div className="id-search-wrap">
          <input
            className="id-search"
            placeholder="Note id to fetch"
            value={idToFetch}
            onChange={(e) => setIdToFetch(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') fetchNoteById(idToFetch); }}
          />
          <button className="icon clear" onClick={() => setIdToFetch('')} title="Clear">×</button>
        </div>
        <button className="btn ghost" onClick={() => fetchNoteById(idToFetch)} disabled={!idToFetch}>Fetch by ID</button>
      </div>

      <form className="note-form" onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="form-actions">
          <button type="submit">{editingId ? 'Update' : 'Create'}</button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTitle('');
                setContent('');
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div>Loading...</div>
      ) : notes.length === 0 ? (
        <div>No notes yet.</div>
      ) : (
        <ul className="notes-list">
          {notes.map((n) => (
            <li key={n.id} className="note">
              <div className="note-header">
                <strong>{n.title}</strong>
                <div className="note-actions">
                  <button onClick={() => fetchNoteById(n.id)}>View</button>
                  <button onClick={() => startEdit(n)}>Edit</button>
                  <button onClick={() => handleDelete(n.id)}>Delete</button>
                </div>
              </div>
              <p>{n.content}</p>
            </li>
          ))}
        </ul>
      )}
      {fetchedNote && (
        <div className="note detail">
          <h3>Fetched note (from GET /notes/:id)</h3>
          <strong>{fetchedNote.title}</strong>
          <p>{fetchedNote.content}</p>
        </div>
      )}
    </div>
  );
}

export default App;
