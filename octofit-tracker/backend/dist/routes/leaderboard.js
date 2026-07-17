import { Router } from 'express';
import { LeaderboardEntry } from '../models/leaderboard.js';
const router = Router();
router.get('/', async (_req, res) => {
    const leaderboard = await LeaderboardEntry.find({}).sort({ points: -1 }).lean();
    res.json(leaderboard);
});
export default router;
