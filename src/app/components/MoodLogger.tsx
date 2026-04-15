import { motion } from "motion/react";
import { useState } from "react";

type Mood = "happy" | "neutral" | "sad" | "stressed" | "anxious";

interface MoodLoggerProps {
  onMoodLogged: (mood: Mood, note: string) => void;
}

const moods = [
  { id: "happy" as Mood, emoji: "😊", label: "Happy", color: "bg-emerald-100 hover:bg-emerald-200" },
  { id: "neutral" as Mood, emoji: "😐", label: "Neutral", color: "bg-slate-100 hover:bg-slate-200" },
  { id: "sad" as Mood, emoji: "😔", label: "Sad", color: "bg-blue-100 hover:bg-blue-200" },
  { id: "stressed" as Mood, emoji: "😫", label: "Stressed", color: "bg-amber-100 hover:bg-amber-200" },
  { id: "anxious" as Mood, emoji: "😰", label: "Anxious", color: "bg-purple-100 hover:bg-purple-200" },
];

export function MoodLogger({ onMoodLogged }: MoodLoggerProps) {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [note, setNote] = useState("");
  const [showNote, setShowNote] = useState(false);

  const handleMoodSelect = (mood: Mood) => {
    setSelectedMood(mood);
    setShowNote(true);
  };

  const handleSubmit = () => {
    if (selectedMood) {
      onMoodLogged(selectedMood, note);
      setSelectedMood(null);
      setNote("");
      setShowNote(false);
    }
  };

  const handleSkip = () => {
    if (selectedMood) {
      onMoodLogged(selectedMood, "");
      setSelectedMood(null);
      setNote("");
      setShowNote(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-center mb-3 text-slate-800">How are you feeling today?</h1>
        <p className="text-center text-slate-500 mb-12">Select the emotion that best describes your current mood</p>

        <div className="grid grid-cols-5 gap-4 mb-8">
          {moods.map((mood, index) => (
            <motion.button
              key={mood.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleMoodSelect(mood.id)}
              className={`${mood.color} rounded-3xl p-6 flex flex-col items-center gap-3 transition-all ${
                selectedMood === mood.id ? "ring-4 ring-indigo-400" : ""
              }`}
            >
              <span className="text-5xl">{mood.emoji}</span>
              <span className="text-sm text-slate-700">{mood.label}</span>
            </motion.button>
          ))}
        </div>

        {showNote && selectedMood && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg shadow-indigo-100/50"
          >
            <label className="block mb-3 text-slate-700">
              How are you feeling? (Optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Share your thoughts, feelings, or what's on your mind..."
              className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
            />

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSubmit}
                className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl transition-colors"
              >
                Save Entry
              </button>
              <button
                onClick={handleSkip}
                className="px-6 py-3 text-slate-600 hover:text-slate-800 transition-colors"
              >
                Skip Note
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
