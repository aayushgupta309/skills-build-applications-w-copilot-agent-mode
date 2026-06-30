import { Schema, model } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  team?: string;
  role: 'member' | 'coach' | 'admin';
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  team: { type: String, required: false },
  role: { type: String, required: true, default: 'member' },
});

export default model<IUser>('User', userSchema);
