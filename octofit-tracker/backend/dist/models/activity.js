"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const activitySchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true },
    durationMinutes: { type: Number, required: true },
    distanceKm: { type: Number, required: false },
    caloriesBurned: { type: Number, required: true },
    createdAt: { type: Date, default: () => new Date(), required: true },
});
exports.default = (0, mongoose_1.model)('Activity', activitySchema);
