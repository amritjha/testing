import axios from 'axios';

type NoteCreate = { title: string; content?: string };
type Note = { id: string; title: string; content?: string };

const client = axios.create({
  baseURL: '/', 
  headers: { 'Content-Type': 'application/json' }
});

export async function getNotes(): Promise<Note[]> {
  const res = await client.get('/api/notes');
  return res.data;
}

export async function getNote(id: string): Promise<Note> {
  const res = await client.get(`/api/notes/${id}`);
  return res.data;
}

export async function createNote(payload: NoteCreate): Promise<Note> {
  const res = await client.post('/api/notes', payload);
  return res.data;
}

export async function updateNote(id: string, payload: Partial<NoteCreate>): Promise<Note> {
  const res = await client.put(`/api/notes/${id}`, payload);
  return res.data;
}

export async function deleteNote(id: string): Promise<void> {
  await client.delete(`/api/notes/${id}`);
}

const api = {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote
};

export default api;
