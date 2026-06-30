"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const team_1 = __importDefault(require("../models/team"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const teams = await team_1.default.find().populate('members');
    res.json(teams);
});
router.post('/', async (req, res) => {
    const team = new team_1.default(req.body);
    await team.save();
    res.status(201).json(team);
});
router.get('/:id', async (req, res) => {
    const team = await team_1.default.findById(req.params.id).populate('members');
    if (!team)
        return res.status(404).json({ error: 'Team not found' });
    res.json(team);
});
router.put('/:id', async (req, res) => {
    const team = await team_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    }).populate('members');
    if (!team)
        return res.status(404).json({ error: 'Team not found' });
    res.json(team);
});
router.delete('/:id', async (req, res) => {
    const team = await team_1.default.findByIdAndDelete(req.params.id);
    if (!team)
        return res.status(404).json({ error: 'Team not found' });
    res.status(204).send();
});
exports.default = router;
