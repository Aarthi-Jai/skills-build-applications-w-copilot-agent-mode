import mongoose, { Schema } from 'mongoose';
const workoutSchema = new Schema({
    title: { type: String, required: true, unique: true },
    difficulty: { type: String, required: true },
    duration: { type: String, required: true },
    focus: { type: String, required: true },
});
export const Workout = mongoose.model('Workout', workoutSchema);
