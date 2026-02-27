import { CheckCircle2, Circle, Trash2, Flame } from "lucide-react";

export default function HabitCard({ habit, onToggle, onDelete }) {
  const { id, name, streak, doneToday } = habit;

  return (
    <div
      className={`flex items-center justify-between bg-white rounded-xl px-5 py-4 shadow-sm border transition-all ${
        doneToday ? "border-indigo-300 bg-indigo-50" : "border-gray-200"
      }`}
    >
      {/* Check button + name */}
      <button
        onClick={() => onToggle(id)}
        className="flex items-center gap-3 flex-1 text-left group"
        aria-label={doneToday ? "Mark undone" : "Mark done"}
      >
        {doneToday ? (
          <CheckCircle2 className="text-indigo-500 shrink-0" size={24} />
        ) : (
          <Circle className="text-gray-300 group-hover:text-indigo-400 shrink-0 transition" size={24} />
        )}
        <span
          className={`text-sm font-medium ${
            doneToday ? "text-indigo-700 line-through" : "text-gray-800"
          }`}
        >
          {name}
        </span>
      </button>

      {/* Streak badge */}
      <div className="flex items-center gap-3 ml-4">
        <span
          className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            streak > 0
              ? "bg-orange-100 text-orange-600"
              : "bg-gray-100 text-gray-400"
          }`}
        >
          <Flame size={12} />
          {streak} day{streak !== 1 ? "s" : ""}
        </span>

        {/* Delete button */}
        <button
          onClick={() => onDelete(id)}
          className="text-gray-300 hover:text-red-400 transition"
          aria-label="Delete habit"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
