import mongoose from 'mongoose';
import { Activity } from '../models/activity.js';
import { LeaderboardEntry } from '../models/leaderboard.js';
import { Team } from '../models/team.js';
import { User } from '../models/user.js';
import { Workout } from '../models/workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
// Seed the octofit_db database with test data
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            User.deleteMany({}),
            Team.deleteMany({}),
            Activity.deleteMany({}),
            LeaderboardEntry.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        await Promise.all([
            User.create([
                {
                    name: 'Ava Chen',
                    email: 'ava.chen@example.com',
                    role: 'admin',
                    fitnessGoal: 'Train for a 10K',
                },
                {
                    name: 'Noah Brooks',
                    email: 'noah.brooks@example.com',
                    role: 'member',
                    fitnessGoal: 'Build strength',
                },
                {
                    name: 'Mia Patel',
                    email: 'mia.patel@example.com',
                    role: 'member',
                    fitnessGoal: 'Improve mobility',
                },
            ]),
            Team.create([
                {
                    name: 'Momentum Squad',
                    members: 8,
                    focus: 'Endurance',
                },
                {
                    name: 'Peak Performers',
                    members: 6,
                    focus: 'Strength',
                },
            ]),
            Activity.create([
                {
                    type: 'Run',
                    duration: '30m',
                    calories: 320,
                    date: '2026-07-15',
                },
                {
                    type: 'Strength',
                    duration: '45m',
                    calories: 250,
                    date: '2026-07-16',
                },
                {
                    type: 'Yoga',
                    duration: '25m',
                    calories: 140,
                    date: '2026-07-17',
                },
            ]),
            LeaderboardEntry.create([
                {
                    name: 'Ava Chen',
                    points: 980,
                    streak: 12,
                },
                {
                    name: 'Noah Brooks',
                    points: 915,
                    streak: 9,
                },
                {
                    name: 'Mia Patel',
                    points: 890,
                    streak: 7,
                },
            ]),
            Workout.create([
                {
                    title: 'HIIT Cardio',
                    difficulty: 'Intermediate',
                    duration: '35m',
                    focus: 'Cardio',
                },
                {
                    title: 'Core Blast',
                    difficulty: 'Beginner',
                    duration: '20m',
                    focus: 'Core',
                },
                {
                    title: 'Strength Builder',
                    difficulty: 'Advanced',
                    duration: '50m',
                    focus: 'Upper Body',
                },
            ]),
        ]);
        console.log('Database seeding complete');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
