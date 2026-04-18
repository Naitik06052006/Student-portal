import { store } from "../store";

const quotes = [
  "Small steps every day lead to big results. Keep going! 🚀",
  "You don't have to be perfect, just consistent. 💪",
  "Every assignment you finish is one step closer to your goal. ✨",
  "Hard work today, easier tomorrow. You've got this! 🌟",
  "Show up, do the work, be proud of yourself. 🎯",
];

export default function StudentWelcome() {
  const name = localStorage.getItem("name") || "there";
  const username = localStorage.getItem("username") || "student";

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  // Pick a quote based on the day so it feels fresh each day
  const quote = quotes[new Date().getDay() % quotes.length];

  const totalAssignments = store.assignments.length;
  const pending = store.assignments.filter(
    (a) => !store.submissions.some((s) => s.assignmentId === a.id && s.studentUsername === username)
  ).length;
  const submitted = totalAssignments - pending;
  const upcoming = store.reminders.filter((r) => new Date(r.date) >= new Date()).length;

  return (
    <div className="mb-8 animate-fade-in-up">
      {/* Welcome banner */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white mb-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 w-32 h-32 bg-indigo-700/30 rounded-full translate-y-1/2 pointer-events-none" />
        <div className="relative z-10">
          <p className="text-blue-200 text-sm font-medium mb-1">📅 {today}</p>
          <h1 className="text-2xl md:text-3xl font-extrabold mb-2">Hey {name}! 👋</h1>
          <p className="text-blue-100 text-sm italic opacity-90">"{quote}"</p>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm card-hover text-center">
          <p className="text-3xl font-extrabold text-blue-600">{totalAssignments}</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Total</p>
          <p className="text-xs text-gray-400">assignments</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm card-hover text-center">
          <p className="text-3xl font-extrabold text-yellow-500">{pending}</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Still to do</p>
          <p className="text-xs text-gray-400">{pending === 1 ? "assignment" : "assignments"}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm card-hover text-center">
          <p className="text-3xl font-extrabold text-green-500">{submitted}</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Done ✅</p>
          <p className="text-xs text-gray-400">{submitted === 1 ? "submitted" : "submitted"}</p>
        </div>
      </div>
    </div>
  );
}
