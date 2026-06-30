"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_1 = __importDefault(require("../models/user"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const users = await user_1.default.find();
    res.json(users);
});
router.post('/', async (req, res) => {
    const user = new user_1.default(req.body);
    await user.save();
    res.status(201).json(user);
});
router.get('/:id', async (req, res) => {
    const user = await user_1.default.findById(req.params.id);
    if (!user)
        return res.status(404).json({ error: 'User not found' });
    res.json(user);
});
router.put('/:id', async (req, res) => {
    const user = await user_1.default.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    if (!user)
        return res.status(404).json({ error: 'User not found' });
    res.json(user);
});
router.delete('/:id', async (req, res) => {
    const user = await user_1.default.findByIdAndDelete(req.params.id);
    if (!user)
        return res.status(404).json({ error: 'User not found' });
    res.status(204).send();
});
exports.default = router;
