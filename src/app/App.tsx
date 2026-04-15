import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Home, TrendingUp, Sparkles } from "lucide-react";
import { MoodLogger } from "./components/MoodLogger";
import { MoodHistory } from "./components/MoodHistory";
import { Insights } from "./components/Insights";
import { format } from "date-fns";

type Mood = "happy" | "neutral" | "sad" | "stressed" | "anxious";
type View = "home" | "history" | "insights";

interface MoodEntry {
  mood: Mood;
  note: string;
  date: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [hasLoggedToday, setHasLoggedToday] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("moodEntries");
    if (stored) {
      const parsedEntries = JSON.parse(stored);
      setEntries(parsedEntries);

      const today = format(new Date(), "yyyy-MM-dd");
      const todayEntry = parsedEntries.find((e: MoodEntry) => e.date === today);
      setHasLoggedToday(!!todayEntry);
    }
  }, []);

  const handleMoodLogged = (mood: Mood, note: string) => {
    const today = format(new Date(), "yyyy-MM-dd");
    const newEntry: MoodEntry = { mood, note, date: today };

    const updatedEntries = entries.filter((e) => e.date !== today);
    updatedEntries.push(newEntry);

    setEntries(updatedEntries);
    setHasLoggedToday(true);
    localStorage.setItem("moodEntries", JSON.stringify(updatedEntries));

    setTimeout(() => setCurrentView("insights"), 300);
  };

  const navItems = [
    { id: "home" as View, label: "Today", icon: Home },
    { id: "history" as View, label: "History", icon: TrendingUp },
    { id: "insights" as View, label: "Insights", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        <header className="py-8 px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-slate-800 mb-2">MindfulMe</h1>
            <p className="text-slate-600">Your personal mental wellness companion</p>
          </motion.div>
        </header>

        <nav className="flex justify-center gap-4 px-6 mb-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                  currentView === item.id
                    ? "bg-white text-indigo-600 shadow-lg shadow-indigo-100/50"
                    : "bg-white/60 text-slate-600 hover:bg-white/80"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </nav>

        <main className="pb-12">
          {currentView === "home" && (
            <>
              {hasLoggedToday ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-2xl mx-auto px-6 text-center"
                >
                  <div className="bg-white rounded-2xl p-12 shadow-lg shadow-indigo-100/50">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                      className="text-6xl mb-4"
                    >
                      ✨
                    </motion.div>
                    <h2 className="mb-3 text-slate-800">You've checked in today!</h2>
                    <p className="text-slate-600 mb-8">
                      Great job staying consistent with your wellness journey
                    </p>
                    <button
                      onClick={() => setCurrentView("insights")}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3 rounded-xl transition-colors"
                    >
                      View Your Insights
                    </button>
                  </div>
                </motion.div>
              ) : (
                <MoodLogger onMoodLogged={handleMoodLogged} />
              )}
            </>
          )}

          {currentView === "history" && <MoodHistory entries={entries} />}

          {currentView === "insights" && <Insights entries={entries} />}
        </main>
      </div>
    </div>
  );
}