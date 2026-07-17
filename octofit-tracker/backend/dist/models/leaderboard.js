import mongoose, { Schema } from 'mongoose';
const leaderboardSchema = new Schema({
    name: { type: String, required: true, unique: true },
    points: { type: Number, required: true },
    streak: { type: Number, required: true },
});
export const LeaderboardEntry = mongoose.model('LeaderboardEntry', leaderboardSchema);
