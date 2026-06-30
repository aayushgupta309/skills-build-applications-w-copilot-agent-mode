"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    team: { type: String, required: false },
    role: { type: String, required: true, default: 'member' },
});
exports.default = (0, mongoose_1.model)('User', userSchema);
