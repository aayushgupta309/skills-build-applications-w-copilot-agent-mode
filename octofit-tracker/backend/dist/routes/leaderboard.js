"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const leaderboard_1 = __importDefault(require("../models/leaderboard"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const leaderboard = await leaderboard_1.default.find().populate('user').sort({ rank: 1 });
    res.json(leaderboard);
});
router.post('/', async (req, res) => {
    const entry = new leaderboard_1.default(req.body);
    await entry.save();
    res.status(201).json(entry);
});
router.get('/:id', async (req, res) => {
    const entry = await leaderboard_1.default.findById(req.params.id).populate('user');
    if (!entry)
        return res.status(404).json({ error: 'Leaderboard entry not found' });
    res.json(entry);
});
router.put('/:id', async (req, res) => {
    const entry = await leaderboard_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    }).populate('user');
    if (!entry)
        return res.status(404).json({ error: 'Leaderboard entry not found' });
    res.json(entry);
});
router.delete('/:id', async (req, res) => {
    const entry = await leaderboard_1.default.findByIdAndDelete(req.params.id);
    if (!entry)
        return res.status(404).json({ error: 'Leaderboard entry not found' });
    res.status(204).send();
});
exports.default = router;
