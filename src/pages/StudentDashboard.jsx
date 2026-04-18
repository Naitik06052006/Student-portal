import { useState } from "react";
import StudentWelcome from "../components/StudentWelcome";
import AssignmentCard from "../components/AssignmentCard";
import ReminderCard from "../components/ReminderCard";
import NotesCard from "../components/NotesCard";
import { store } from "../store";

const tabs = [
  { key: "assignments", label: "Assignments", icon: "📝" },
  { key: "reminders",   label: "Reminders",   icon: "🔔" },
  { key: "notes",       label: "Notes",        icon: "📚" },
];

const emptyMessages = {
  assignments: { icon: "📝", title: "No assignments yet!", body: "Your teacher hasn't posted anything yet. Check back soon." },
  reminders:   { icon: "🔔", title: "All clear for now",   body: "No upcoming reminders. Enjoy the peace while it lasts!" },
  notes:       { icon: "📚", title: "No notes uploaded yet", body: "Your teacher will upload class notes here. Stay tuned." },
};

export default function StudentDashboard() {
  const [tab, setTab] = useState("assignments");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <StudentWelcome />

        <div className="flex gap-2 bg-white border border-gray-100 rounded-2xl p-1.5 shadow-sm mb-6 w-fit">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === t.key
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {tab === "assignments" && (
          store.assignments.length === 0
            ? <EmptyState {...emptyMessages.assignments} />
            : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.assignments.map((a) => <AssignmentCard key={a.id} {...a} />)}
              </div>
        )}
        {tab === "reminders" && (
          store.reminders.length === 0
            ? <EmptyState {...emptyMessages.reminders} />
            : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.reminders.map((r) => <ReminderCard key={r.id} {...r} />)}
              </div>
        )}
        {tab === "notes" && (
          store.notes.length === 0
            ? <EmptyState {...emptyMessages.notes} />
            : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.notes.map((n) => <NotesCard key={n.id} {...n} />)}
              </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ icon, title, body }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <p className="text-gray-700 font-semibold text-lg mb-1">{title}</p>
      <p className="text-gray-400 text-sm max-w-xs">{body}</p>
    </div>
  );
}
