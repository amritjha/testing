const express = require('express');
const router = express.Router();

const Note = require('../../models/Note');

router.get('/', (req, res) => {
  return res.json(Note.getAll());
});

router.get('/:id', (req, res) => {
  const note = Note.getById(req.params.id);
  if (!note) return res.status(404).json({ msg: 'Note not found' });
  return res.json(note);
});

router.post('/', (req, res) => {
  const { title, content } = req.body || {};
  if (!title || String(title).trim() === '') {
    return res.status(400).json({ errors: [{ msg: 'Title is required' }] });
  }

  const note = Note.create({ title: String(title).trim(), content: content || '' });
  return res.status(201).json(note);
});

router.put('/:id', (req, res) => {
  const { title, content } = req.body || {};
  const existing = Note.getById(req.params.id);
  if (!existing) return res.status(404).json({ msg: 'Note not found' });
  const updated = Note.update(req.params.id, { title, content });
  return res.json(updated);
});

router.delete('/:id', (req, res) => {
  const existing = Note.getById(req.params.id);
  if (!existing) return res.status(404).json({ msg: 'Note not found' });

  Note.remove(req.params.id);
  return res.json({ msg: 'Note removed' });
});

module.exports = router;
