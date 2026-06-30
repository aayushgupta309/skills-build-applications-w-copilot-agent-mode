import { Schema, Types, model } from 'mongoose';

export interface IActivity {
  user: Types.ObjectId;
  type: string;
  durationMinutes: number;
  distanceKm?: number;
  caloriesBurned: number;
  createdAt: Date;
}

const activitySchema = new Schema<IActivity>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  distanceKm: { type: Number, required: false },
  caloriesBurned: { type: Number, required: true },
  createdAt: { type: Date, default: () => new Date(), required: true },
});

export default model<IActivity>('Activity', activitySchema);
