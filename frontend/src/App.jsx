import { useState, useEffect } from "react";
import axios from "axios";
import HabitCard from "./components/HabitCard";
import { PlusCircle } from "lucide-react";

const API = "/api/habits";

export default function App() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHabits();
  }, []);

  async function fetchHabits() {
    try {
      const { data } = await axios.get(API);
      setHabits(data);
    } catch {
      setError("Failed to load habits. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  async function addHabit(e) {
    e.preventDefault();
    if (!newHabit.trim()) return;
    try {
      const { data } = await axios.post(API, { name: newHabit });
      setHabits((prev) => [...prev, data]);
      setNewHabit("");
    } catch {
      setError("Failed to add habit.");
    }
  }

  async function toggleHabit(id) {
    try {
      const { data } = await axios.patch(`${API}/${id}/toggle`);
      setHabits((prev) => prev.map((h) => (h.id === id ? data : h)));
    } catch {
      setError("Failed to update habit.");
    }
  }

  async function deleteHabit(id) {
    try {
      await axios.delete(`${API}/${id}`);
      setHabits((prev) => prev.filter((h) => h.id !== id));
    } catch {
      setError("Failed to delete habit.");
    }
  }

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-700 tracking-tight">
            Habit Tracker
          </h1>
          <span className="text-sm text-gray-500">{today}</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error}
            <button className="ml-3 underline" onClick={() => setError("")}>Dismiss</button>
          </div>
        )}

        {/* Add habit form */}
        <form onSubmit={addHabit} className="flex gap-2">
          <input
            type="text"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            placeholder="New habit (e.g. Drink Water)"
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            <PlusCircle size={16} />
            Add
          </button>
        </form>

        {/* Habit list */}
        {loading ? (
          <p className="text-center text-gray-400 py-10">Loading habits…</p>
        ) : habits.length === 0 ? (
          <p className="text-center text-gray-400 py-10">
            No habits yet. Add one above!
          </p>
        ) : (
          <div className="space-y-3">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={toggleHabit}
                onDelete={deleteHabit}
              />
            ))}
          </div>
        )}

        <p className="text-center text-xs text-gray-400 pt-4">
          Licensed under the Apache License 2.0
        </p>
      </main>
    </div>
  );
}
