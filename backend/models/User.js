import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    tier: { type: String, default: 'Tier-1 Placement Track' },
    isPremium: { type: Boolean, default: true },
    gamification: {
      level: { type: Number, default: 1 },
      xp: { type: Number, default: 100 },
      nextLevelXp: { type: Number, default: 1000 },
      streakDays: { type: Number, default: 1 },
      totalPracticeMins: { type: Number, default: 0 },
      coins: { type: Number, default: 50 },
    },
    skills: {
      type: Array,
      default: [
        { label: 'Pronunciation', percentage: 75, color: '#38bdf8' },
        { label: 'Grammar', percentage: 65, color: '#f43f5e' },
        { label: 'Fluency', percentage: 80, color: '#10b981' },
        { label: 'Vocabulary', percentage: 70, color: '#a855f7' },
        { label: 'Confidence', percentage: 82, color: '#f59e0b' },
      ],
    },
    weakTopics: {
      type: Array,
      default: [
        { topic: 'Subject-Verb Agreement', accuracy: 58 },
        { topic: 'Intonation and Stress', accuracy: 65 },
        { topic: 'Word-End Pronunciations', accuracy: 70 },
        { topic: 'Vocabulary Precision', accuracy: 74 },
      ],
    },
    recentMocks: { type: Array, default: [] },
    achievements: {
      type: Array,
      default: [
        { title: 'Streak Starter', desc: '3-day practice streak', unlocked: true },
        { title: 'Habit Builder', desc: '7-day practice streak', unlocked: false },
        { title: 'First Ascent', desc: 'Completed first mock test', unlocked: false },
      ],
    },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);