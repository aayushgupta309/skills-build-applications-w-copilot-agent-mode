import { Schema, model } from 'mongoose';

export interface IWorkout {
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  durationMinutes: number;
  focusAreas: string[];
}

const workoutSchema = new Schema<IWorkout>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: { type: String, required: true, default: 'beginner' },
  durationMinutes: { type: Number, required: true },
  focusAreas: [{ type: String, required: true }],
});

export default model<IWorkout>('Workout', workoutSchema);
