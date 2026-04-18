import { useState } from "react";
import { NavLink } from "react-router-dom";
import { store } from "../store";
import { FiPlus, FiTrash2, FiBookOpen } from "react-icons/fi";

const tabs = [
  { key: "assignments", label: "Assignments", icon: "📝" },
  { key: "reminders",   label: "Reminders",   icon: "🔔" },
  { key: "students",    label: "Students",     icon: "👥" },
];

export default function TeacherDashboard() {
  const name = localStorage.getItem("name") || "Teacher";
  const [tab, setTab] = useState("assignments");

  const [assignments, setAssignments] = useState(store.assignments);
  const [aTitle, setATitle] = useState("");
  const [aSubject, setASubject] = useState("");
  const [aDeadline, setADeadline] = useState("");

  const [reminders, setReminders] = useState(store.reminders);
  const [rTitle, setRTitle] = useState("");
  const [rDesc, setRDesc] = useState("");
  const [rDate, setRDate] = useState("");

  const [students, setStudents] = useState([{ id: 1, name: "Student", username: "student", email: "" }]);
  const [sName, setSName] = useState("");
  const [sUsername, setSUsername] = useState("");
  const [sPassword, setSPassword] = useState("");
  const [sEmail, setSEmail] = useState("");
  const [sError, setSError] = useState("");

  const addAssignment = (e) => {
    e.preventDefault();
    const item = { id: store.nextId++, title: aTitle, subject: aSubject, deadline: aDeadline };
    store.assignments.unshift(item);
    setAssignments([...store.assignments]);
    setATitle(""); setASubject(""); setADeadline("");
  };
  const deleteAssignment = (id) => {
    const idx = store.assignments.findIndex((a) => a.id === id);
    if (idx !== -1) store.assignments.splice(idx, 1);
    setAssignments([...store.assignments]);
  };

  const addReminder = (e) => {
    e.preventDefault();
    const item = { id: store.nextId++, title: rTitle, description: rDesc, date: rDate };
    store.reminders.push(item);
    setReminders([...store.reminders]);
    setRTitle(""); setRDesc(""); setRDate("");
  };
  const deleteReminder = (id) => {
    const idx = store.reminders.findIndex((r) => r.id === id);
    if (idx !== -1) store.reminders.splice(idx, 1);
    setReminders([...store.reminders]);
  };

  const addStudent = (e) => {
    e.preventDefault();
    setSError("");
    if (students.find((s) => s.username === sUsername)) {
      return setSError("That username is already taken — try a different one.");
    }
    setStudents((prev) => [...prev, { id: store.nextId++, name: sName, username: sUsername, email: sEmail }]);
    setSName(""); setSUsername(""); setSPassword(""); setSEmail("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-6 text-white mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-indigo-200 text-sm font-medium mb-1">Teacher Dashboard</p>
              <h1 className="text-2xl md:text-3xl font-extrabold">Hey {name}, ready to teach? 👨🏫</h1>
            </div>
            <div className="flex gap-4">
              {[
                { val: assignments.length, label: "Assignments" },
                { val: reminders.length,   label: "Reminders" },
                { val: students.length,    label: "Students" },
              ].map((s, i) => (
                <div key={i} className="bg-white/15 rounded-xl px-4 py-2 text-center">
                  <p className="text-2xl font-extrabold">{s.val}</p>
                  <p className="text-indigo-200 text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 bg-white border border-gray-100 rounded-2xl p-1.5 shadow-sm mb-6 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === t.key
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
          <NavLink to="/upload-notes" className="ml-auto">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-indigo-600 hover:bg-indigo-50 border border-indigo-200 transition-all">
              <FiBookOpen /> Upload Notes
            </button>
          </NavLink>
        </div>

        {/* Assignments */}
        {tab === "assignments" && (
          <div className="grid md:grid-cols-5 gap-6">
            <form onSubmit={addAssignment} className="md:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4 h-fit">
              <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                <FiPlus className="text-indigo-600" /> New Assignment
              </h2>
              <Field label="What's the assignment?" value={aTitle} onChange={setATitle} placeholder="e.g. Chapter 5 exercises" />
              <Field label="Which subject?" value={aSubject} onChange={setASubject} placeholder="e.g. Mathematics" />
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">When is it due?</label>
                <input type="date" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" value={aDeadline} onChange={(e) => setADeadline(e.target.value)} required />
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
                Post Assignment
              </button>
            </form>
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-bold text-gray-900 text-lg">
                {assignments.length === 0 ? "No assignments posted yet" : `Posted assignments (${assignments.length})`}
              </h2>
              {assignments.length === 0 && (
                <EmptyState icon="📝" title="Nothing here yet" body="Post your first assignment using the form on the left." />
              )}
              {assignments.map((a) => (
                <div key={a.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between card-hover">
                  <div>
                    <p className="font-semibold text-gray-900">{a.title}</p>
                    <p className="text-sm text-gray-500">{a.subject} · 📅 {a.deadline}</p>
                  </div>
                  <button onClick={() => deleteAssignment(a.id)} className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-medium px-3 py-1.5 rounded-xl transition-colors">
                    <FiTrash2 size={13} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reminders */}
        {tab === "reminders" && (
          <div className="grid md:grid-cols-5 gap-6">
            <form onSubmit={addReminder} className="md:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4 h-fit">
              <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                <FiPlus className="text-indigo-600" /> New Reminder
              </h2>
              <Field label="What's the reminder?" value={rTitle} onChange={setRTitle} placeholder="e.g. Sports Day" />
              <Field label="Any extra details? (optional)" value={rDesc} onChange={setRDesc} placeholder="e.g. Bring PE kit" />
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">When is it?</label>
                <input type="date" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" value={rDate} onChange={(e) => setRDate(e.target.value)} required />
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
                Post Reminder
              </button>
            </form>
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-bold text-gray-900 text-lg">
                {reminders.length === 0 ? "No reminders yet" : `Reminders (${reminders.length})`}
              </h2>
              {reminders.length === 0 && (
                <EmptyState icon="🔔" title="Nothing scheduled" body="Add a reminder on the left and students will see it right away." />
              )}
              {reminders.map((r) => (
                <div key={r.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between card-hover">
                  <div>
                    <p className="font-semibold text-gray-900">{r.title}</p>
                    <p className="text-sm text-gray-500">{r.description && `${r.description} · `}📅 {r.date}</p>
                  </div>
                  <button onClick={() => deleteReminder(r.id)} className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-medium px-3 py-1.5 rounded-xl transition-colors">
                    <FiTrash2 size={13} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Students */}
        {tab === "students" && (
          <div className="grid md:grid-cols-5 gap-6">
            <form onSubmit={addStudent} className="md:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4 h-fit">
              <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                <FiPlus className="text-green-600" /> Add a Student
              </h2>
              {sError && (
                <p className="text-red-500 text-sm bg-red-50 px-3 py-2 rounded-xl">⚠️ {sError}</p>
              )}
              <Field label="Student's full name" value={sName} onChange={setSName} placeholder="e.g. Priya Sharma" />
              <Field label="Username they'll use to log in" value={sUsername} onChange={setSUsername} placeholder="e.g. priya2025" />
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Set a password for them</label>
                <input type="password" placeholder="Something they'll remember" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" value={sPassword} onChange={(e) => setSPassword(e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input type="email" placeholder="e.g. priya@school.com" className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" value={sEmail} onChange={(e) => setSEmail(e.target.value)} />
              </div>
              <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-all">
                Add Student
              </button>
            </form>
            <div className="md:col-span-3 space-y-3">
              <h2 className="font-bold text-gray-900 text-lg">
                {students.length === 0 ? "No students yet" : `Your students (${students.length})`}
              </h2>
              {students.length === 0 && (
                <EmptyState icon="👥" title="No students added yet" body="Add your first student using the form on the left." />
              )}
              {students.map((s) => (
                <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between card-hover">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {s.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{s.name}</p>
                      <p className="text-sm text-gray-500">@{s.username}{s.email && ` · ${s.email}`}</p>
                    </div>
                  </div>
                  <button onClick={() => setStudents((prev) => prev.filter((x) => x.id !== s.id))} className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-medium px-3 py-1.5 rounded-xl transition-colors">
                    <FiTrash2 size={13} /> Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </div>
  );
}

function EmptyState({ icon, title, body }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-gray-100">
      <div className="text-4xl mb-3">{icon}</div>
      <p className="text-gray-700 font-semibold mb-1">{title}</p>
      <p className="text-gray-400 text-sm max-w-xs">{body}</p>
    </div>
  );
}
