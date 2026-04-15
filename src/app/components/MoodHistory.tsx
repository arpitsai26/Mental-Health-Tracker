import { motion } from "motion/react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { format, subDays } from "date-fns";

type Mood = "happy" | "neutral" | "sad" | "stressed" | "anxious";

interface MoodEntry {
  mood: Mood;
  note: string;
  date: string;
}

interface MoodHistoryProps {
  entries: MoodEntry[];
}

const moodToValue: Record<Mood, number> = {
  happy: 5,
  neutral: 3,
  sad: 2,
  stressed: 2,
  anxious: 1,
};

const moodEmoji: Record<Mood, string> = {
  happy: "😊",
  neutral: "😐",
  sad: "😔",
  stressed: "😫",
  anxious: "😰",
};

export function MoodHistory({ entries }: MoodHistoryProps) {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = format(subDays(new Date(), 6 - i), "yyyy-MM-dd");
    const entry = entries.find((e) => e.date === date);
    return {
      date,
      displayDate: format(subDays(new Date(), 6 - i), "EEE"),
      value: entry ? moodToValue[entry.mood] : null,
      mood: entry?.mood,
      emoji: entry ? moodEmoji[entry.mood] : "",
    };
  });

  const recentEntries = entries.slice(-5).reverse();

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-8 text-slate-800">Your Mood Journey</h2>

        <div className="bg-white rounded-2xl p-8 shadow-lg shadow-indigo-100/50 mb-8">
          <h3 className="mb-6 text-slate-700">Last 7 Days</h3>

          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={last7Days}>
              <XAxis
                dataKey="displayDate"
                stroke="#94a3b8"
                style={{ fontSize: '14px' }}
              />
              <YAxis
                domain={[0, 5]}
                ticks={[1, 2, 3, 4, 5]}
                stroke="#94a3b8"
                style={{ fontSize: '14px' }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload[0]) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white px-4 py-2 rounded-lg shadow-lg border border-slate-200">
                        <p className="text-sm text-slate-600">{data.displayDate}</p>
                        {data.emoji && (
                          <p className="text-2xl mt-1">{data.emoji}</p>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ fill: "#6366f1", r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="flex justify-center gap-8 mt-6 pt-6 border-t border-slate-100">
            {last7Days.map((day, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <span className="text-xs text-slate-500">{day.displayDate}</span>
                <span className="text-3xl">{day.emoji || "—"}</span>
              </div>
            ))}
          </div>
        </div>

        {recentEntries.length > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-lg shadow-indigo-100/50">
            <h3 className="mb-6 text-slate-700">Recent Entries</h3>
            <div className="space-y-4">
              {recentEntries.map((entry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 p-4 bg-slate-50 rounded-xl"
                >
                  <span className="text-3xl">{moodEmoji[entry.mood]}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-slate-700 capitalize">{entry.mood}</span>
                      <span className="text-xs text-slate-500">
                        {format(new Date(entry.date), "MMM d, yyyy")}
                      </span>
                    </div>
                    {entry.note && (
                      <p className="text-sm text-slate-600 mt-2">{entry.note}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
