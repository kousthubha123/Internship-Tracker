import { Router } from 'express';
import mongoose from 'mongoose';
import Application, { STATUSES } from '../models/Application.js';

const router = Router();
const FIELDS = ['company', 'role', 'status', 'deadline', 'notes'];
// Copy only allowed fields so clients cannot set _id or timestamps
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));

router.param('id', (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : res.status(400).json({ error: 'Invalid id' }));

router.get('/', async (req, res) => {
  const { status } = req.query;
  if (status && !STATUSES.includes(status)) return res.status(400).json({ error: 'Unknown status' });
  res.json(await Application.find(status ? { status } : {}).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

router.patch('/:id', async (req, res) => {
  const doc = await Application.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  if (!doc) return res.status(404).json({ error: 'Application not found' });
  res.json(doc);
});

router.delete('/:id', async (req, res) => {
  const doc = await Application.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ error: 'Application not found' });
  res.status(204).end();
});

export default router;