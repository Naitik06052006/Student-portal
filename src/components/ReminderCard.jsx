import { FiBell, FiCalendar } from "react-icons/fi";

function humanCountdown(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const diff = Math.round((d - today) / (1000 * 60 * 60 * 24));

  if (diff < 0) return { text: "Already passed", past: true };
  if (diff === 0) return { text: "That's today!", today: true };
  if (diff === 1) return { text: "Tomorrow!", urgent: true };
  if (diff <= 3) return { text: `In ${diff} days`, urgent: true };
  return { text: `In ${diff} days`, urgent: false };
}

export default function ReminderCard({ title, date, description }) {
  const { text, past, today: isToday, urgent } = humanCountdown(date);

  const accentColor = past ? "bg-gray-300" : isToday ? "bg-red-500" : urgent ? "bg-orange-400" : "bg-green-400";
  const badgeBg = past
    ? "bg-gray-100 text-gray-400"
    : isToday
    ? "bg-red-100 text-red-600"
    : urgent
    ? "bg-orange-100 text-orange-600"
    : "bg-green-100 text-green-700";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm card-hover p-5 relative overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl ${accentColor}`} />

      <div className="flex items-start justify-between mt-1 mb-2">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${past ? "bg-gray-100" : "bg-purple-100"}`}>
            <FiBell className={past ? "text-gray-400" : "text-purple-600"} />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-base leading-tight">{title}</h3>
            {description && <p className="text-sm text-gray-500 mt-0.5">{description}</p>}
          </div>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ml-2 ${badgeBg}`}>
          {isToday ? "🔔 " : past ? "" : "⏰ "}{text}
        </span>
      </div>

      <div className="flex items-center gap-1.5 text-sm text-gray-400 mt-3">
        <FiCalendar size={13} />
        <span>{date}</span>
      </div>
    </div>
  );
}
