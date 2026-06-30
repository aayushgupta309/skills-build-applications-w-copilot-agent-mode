import { Router } from 'express';
import Leaderboard from '../models/leaderboard';

const router = Router();

router.get('/', async (_req, res) => {
  const leaderboard = await Leaderboard.find().populate('user').sort({ rank: 1 });
  res.json(leaderboard);
});

router.post('/', async (req, res) => {
  const entry = new Leaderboard(req.body);
  await entry.save();
  res.status(201).json(entry);
});

router.get('/:id', async (req, res) => {
  const entry = await Leaderboard.findById(req.params.id).populate('user');
  if (!entry) return res.status(404).json({ error: 'Leaderboard entry not found' });
  res.json(entry);
});

router.put('/:id', async (req, res) => {
  const entry = await Leaderboard.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  }).populate('user');
  if (!entry) return res.status(404).json({ error: 'Leaderboard entry not found' });
  res.json(entry);
});

router.delete('/:id', async (req, res) => {
  const entry = await Leaderboard.findByIdAndDelete(req.params.id);
  if (!entry) return res.status(404).json({ error: 'Leaderboard entry not found' });
  res.status(204).send();
});

export default router;
