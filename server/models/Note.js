const notes = new Map();
let idCounter = 1;

function _now() {
  return new Date().toISOString();
}

function create({ title, content }) {
  const id = String(idCounter++);
  const note = {
    id,
    title: String(title || ''),
    content: String(content || ''),
    createdAt: _now(),
    updatedAt: _now()
  };
  notes.set(id, note);
  return note;
}

function getAll() {
  return Array.from(notes.values());
}

function getById(id) {
  return notes.get(String(id)) || null;
}

function update(id, { title, content }) {
  const key = String(id);
  const existing = notes.get(key);
  if (!existing) return null;
  if (typeof title !== 'undefined') existing.title = String(title);
  if (typeof content !== 'undefined') existing.content = String(content);
  existing.updatedAt = _now();
  notes.set(key, existing);
  return existing;
}

function remove(id) {
  return notes.delete(String(id));
}

function clear() {
  notes.clear();
  idCounter = 1;
}

module.exports = {
  create,
  getAll,
  getById,
  update,
  remove,
  clear
};
