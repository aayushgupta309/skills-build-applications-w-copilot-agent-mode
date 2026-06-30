"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const workoutSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: { type: String, required: true, default: 'beginner' },
    durationMinutes: { type: Number, required: true },
    focusAreas: [{ type: String, required: true }],
});
exports.default = (0, mongoose_1.model)('Workout', workoutSchema);
