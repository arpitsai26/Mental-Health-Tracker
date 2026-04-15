import { motion } from "motion/react";
import { Lightbulb, TrendingUp, Calendar } from "lucide-react";

type Mood = "happy" | "neutral" | "sad" | "stressed" | "anxious";

interface MoodEntry {
  mood: Mood;
  note: string;
  date: string;
}

interface InsightsProps {
  entries: MoodEntry[];
}

const moodSuggestions: Record<Mood, string[]> = {
  happy: [
    "Keep up the positive momentum! 🌟",
    "Take a moment to appreciate what's going well",
    "Share your joy with someone you care about",
  ],
  neutral: [
    "Try a short walk to energize your mind",
    "Listen to your favorite music",
    "Connect with a friend or loved one",
  ],
  sad: [
    "Take deep breaths. This moment will pass 💙",
    "Try a 5-minute breathing exercise",
    "Reach out to someone you trust",
    "Be gentle with yourself today",
  ],
  stressed: [
    "Try a 10-minute meditation session",
    "Break your tasks into smaller steps",
    "Step away and take a short break",
    "Practice progressive muscle relaxation",
  ],
  anxious: [
    "Ground yourself: name 5 things you can see",
    "Try box breathing: 4 counts in, hold, 4 out",
    "Write down your worries to externalize them",
    "Focus on what you can control right now",
  ],
};

export function Insights({ entries }: InsightsProps) {
  const moodCounts = entries.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as Record<Mood, number>);

  const mostFrequentMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as Mood;
  const totalEntries = entries.length;
  const currentStreak = calculateStreak(entries);

  const latestEntry = entries[entries.length - 1];
  const suggestions = latestEntry ? moodSuggestions[latestEntry.mood] : [];

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-8 text-slate-800">Insights & Suggestions</h2>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-6 shadow-lg shadow-indigo-100/50"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Calendar className="w-5 h-5 text-indigo-600" />
              </div>
              <span className="text-sm text-slate-600">Current Streak</span>
            </div>
            <motion.p
              className="text-4xl text-slate-800"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
            >
              {currentStreak} 🔥
            </motion.p>
            <p className="text-xs text-slate-500 mt-2">days in a row</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-6 shadow-lg shadow-indigo-100/50"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-sm text-slate-600">Total Entries</span>
            </div>
            <p className="text-4xl text-slate-800">{totalEntries}</p>
            <p className="text-xs text-slate-500 mt-2">mood logs</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-6 shadow-lg shadow-indigo-100/50"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Lightbulb className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-sm text-slate-600">Most Common</span>
            </div>
            <p className="text-4xl capitalize text-slate-800">{mostFrequentMood || "—"}</p>
            <p className="text-xs text-slate-500 mt-2">
              {moodCounts[mostFrequentMood] || 0} times
            </p>
          </motion.div>
        </div>

        {suggestions.length > 0 && (
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 shadow-lg shadow-indigo-100/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                <Lightbulb className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-slate-800">Suggestions for You</h3>
            </div>

            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-sm"
                >
                  <p className="text-slate-700">{suggestion}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {totalEntries >= 7 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg shadow-indigo-100/50 mt-8"
          >
            <h3 className="mb-4 text-slate-800">Pattern Recognition</h3>
            <div className="space-y-3">
              <p className="text-slate-600">
                📊 You've logged {totalEntries} entries. Keep it up to see more detailed patterns!
              </p>
              {currentStreak >= 3 && (
                <p className="text-slate-600">
                  🎯 Amazing! You're on a {currentStreak}-day streak. Consistency builds self-awareness.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

function calculateStreak(entries: MoodEntry[]): number {
  if (entries.length === 0) return 0;

  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < sortedEntries.length; i++) {
    const entryDate = new Date(sortedEntries[i].date);
    entryDate.setHours(0, 0, 0, 0);

    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - i);
    expectedDate.setHours(0, 0, 0, 0);

    if (entryDate.getTime() === expectedDate.getTime()) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
