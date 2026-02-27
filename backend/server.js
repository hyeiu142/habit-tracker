const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// In-memory data store
let habits = [
  { id: 1, name: "Drink Water", createdAt: "2026-02-20", checkedDates: ["2026-02-25", "2026-02-26", "2026-02-27"], streak: 3 },
  { id: 2, name: "Exercise",    createdAt: "2026-02-20", checkedDates: ["2026-02-26", "2026-02-27"], streak: 2 },
  { id: 3, name: "Read 30 mins", createdAt: "2026-02-22", checkedDates: ["2026-02-27"], streak: 1 },
];
let nextId = 4;

function getToday() {
  return new Date().toISOString().split("T")[0];
}

// Calculate consecutive streak ending today or yesterday
function calcStreak(checkedDates) {
  if (!checkedDates.length) return 0;
  const sorted = [...new Set(checkedDates)].sort().reverse();
  let streak = 0;
  let cursor = new Date(getToday());
  for (const d of sorted) {
    const diff = (cursor - new Date(d)) / 86400000;
    if (diff === 0 || diff === 1) {
      streak++;
      cursor = new Date(d);
    } else {
      break;
    }
  }
  return streak;
}

// GET /api/habits
app.get("/api/habits", (req, res) => {
  const today = getToday();
  const result = habits.map((h) => ({
    ...h,
    streak: calcStreak(h.checkedDates),
    doneToday: h.checkedDates.includes(today),
  }));
  res.json(result);
});

// POST /api/habits
app.post("/api/habits", (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: "Habit name is required" });
  }
  const habit = {
    id: nextId++,
    name: name.trim(),
    createdAt: getToday(),
    checkedDates: [],
    streak: 0,
  };
  habits.push(habit);
  res.status(201).json({ ...habit, doneToday: false });
});

// PATCH /api/habits/:id/toggle
app.patch("/api/habits/:id/toggle", (req, res) => {
  const habit = habits.find((h) => h.id === parseInt(req.params.id));
  if (!habit) return res.status(404).json({ error: "Habit not found" });
  const today = getToday();
  if (habit.checkedDates.includes(today)) {
    habit.checkedDates = habit.checkedDates.filter((d) => d !== today);
  } else {
    habit.checkedDates.push(today);
  }
  const streak = calcStreak(habit.checkedDates);
  res.json({ ...habit, streak, doneToday: habit.checkedDates.includes(today) });
});

// DELETE /api/habits/:id
app.delete("/api/habits/:id", (req, res) => {
  const idx = habits.findIndex((h) => h.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Habit not found" });
  habits.splice(idx, 1);
  res.status(204).send();
});

app.listen(PORT, () => console.log(`Habit Tracker API running on port ${PORT}`));
