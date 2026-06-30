import mongoose from 'mongoose';
import User from '../src/models/user';
import Team from '../src/models/team';
import Activity from '../src/models/activity';
import Workout from '../src/models/workout';
import Leaderboard from '../src/models/leaderboard';

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db';

async function seed() {
  await mongoose.connect(mongoUri, {
    dbName: 'octofit_db',
  });

  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Activity.deleteMany({}),
    Workout.deleteMany({}),
    Leaderboard.deleteMany({}),
  ]);

  const users = await User.create([
    { name: 'Ava Chen', email: 'ava@example.com', role: 'member' },
    { name: 'Leo Martinez', email: 'leo@example.com', role: 'coach' },
    { name: 'Mia Patel', email: 'mia@example.com', role: 'member' },
  ]);

  const teams = await Team.create([
    {
      name: 'Morning Movers',
      description: 'Early birds who love running and mobility flows.',
      members: [users[0]._id, users[2]._id],
    },
    {
      name: 'Strength Squad',
      description: 'Focused on lifting and strength training.',
      members: [users[1]._id],
    },
  ]);

  const workouts = await Workout.create([
    {
      title: 'Core Builder',
      description: 'A set of bodyweight exercises to strengthen your core.',
      difficulty: 'intermediate',
      durationMinutes: 30,
      focusAreas: ['core', 'stability'],
    },
    {
      title: 'Endurance Run',
      description: 'A moderate-paced run to improve stamina.',
      difficulty: 'beginner',
      durationMinutes: 40,
      focusAreas: ['cardio', 'endurance'],
    },
  ]);

  const activities = await Activity.create([
    {
      user: users[0]._id,
      type: 'Running',
      durationMinutes: 35,
      distanceKm: 6,
      caloriesBurned: 420,
      createdAt: new Date(),
    },
    {
      user: users[2]._id,
      type: 'Mobility Flow',
      durationMinutes: 20,
      caloriesBurned: 120,
      createdAt: new Date(),
    },
  ]);

  await Leaderboard.create([
    { user: users[0]._id, score: 920, rank: 1 },
    { user: users[2]._id, score: 830, rank: 2 },
    { user: users[1]._id, score: 780, rank: 3 },
  ]);

  console.log('Seed complete:', {
    users: users.length,
    teams: teams.length,
    workouts: workouts.length,
    activities: activities.length,
  });

  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
