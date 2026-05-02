import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../store";
import { teacherApi, studentApi } from "../api";
import { FiUsers, FiBookOpen, FiFileText, FiBell, FiTrash2, FiPlus, FiX, FiLogOut, FiMenu, FiEdit2, FiToggleLeft, FiToggleRight } from "react-icons/fi";

const TABS = ["Teachers", "Students", "Assignments", "Notes", "Reminders"];

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><FiX size={20} /></button>
        <h3 className="text-lg font-bold text-gray-800 mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function AdminDashboard() {
  const [tab, setTab] = useState("Teachers");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const name = localStorage.getItem("name") || "Admin";

  const logout = () => { localStorage.clear(); navigate("/"); };
  const [, forceUpdate] = useState(0);
  const refresh = () => forceUpdate(n => n + 1);
  const [modal, setModal] = useState(null); // "teacher" | "edit-teacher" | "student" | "edit-student" | ...
  const [form, setForm] = useState({});
  const [editTarget, setEditTarget] = useState(null);

  const [teachers, setTeachers] = useState([]);
  const [teacherLoading, setTeacherLoading] = useState(false);
  const [teacherError, setTeacherError] = useState("");

  const [students, setStudents] = useState([]);
  const [studentLoading, setStudentLoading] = useState(false);
  const [studentError, setStudentError] = useState("");

  useEffect(() => {
    teacherApi.getAll()
      .then(data => setTeachers(Array.isArray(data) ? data : []))
      .catch(() => setTeacherError("Could not load teachers from server."));
    studentApi.getAll()
      .then(data => setStudents(Array.isArray(data) ? data : []))
      .catch(() => setStudentError("Could not load students from server."));
  }, []);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const deleteItem = (arr, id) => {
    const idx = arr.findIndex(x => x.id === id);
    if (idx !== -1) { arr.splice(idx, 1); refresh(); }
  };

  const addTeacher = async () => {
    if (!form.name || !form.username || !form.password || !form.subject) return;
    setTeacherLoading(true);
    setTeacherError("");
    try {
      const newTeacher = await teacherApi.add(form);
      setTeachers(prev => [...prev, newTeacher]);
      setModal(null);
      setForm({});
    } catch (err) {
      setTeacherError(err.message);
    } finally {
      setTeacherLoading(false);
    }
  };

  const updateTeacher = async () => {
    if (!form.name || !form.username || !form.subject) return;
    setTeacherLoading(true); setTeacherError("");
    try {
      const updated = await teacherApi.update(editTarget.id, form);
      setTeachers(prev => prev.map(t => t.id === updated.id ? updated : t));
      setModal(null); setForm({}); setEditTarget(null);
    } catch (err) { setTeacherError(err.message); }
    finally { setTeacherLoading(false); }
  };

  const toggleTeacher = async (id) => {
    try {
      const updated = await teacherApi.toggleStatus(id);
      setTeachers(prev => prev.map(t => t.id === updated.id ? updated : t));
    } catch (err) { setTeacherError(err.message); }
  };

  const deleteTeacher = async (id) => {
    try {
      await teacherApi.delete(id);
      setTeachers(prev => prev.filter(t => t.id !== id));
    } catch (err) { setTeacherError(err.message); }
  };

  const addStudent = async () => {
    if (!form.name || !form.username || !form.password) return;
    setStudentLoading(true); setStudentError("");
    try {
      const s = await studentApi.add(form);
      setStudents(prev => [...prev, s]);
      store.students.push({ ...s });
      setModal(null); setForm({});
    } catch (err) { setStudentError(err.message); }
    finally { setStudentLoading(false); }
  };

  const updateStudent = async () => {
    if (!form.name || !form.username) return;
    setStudentLoading(true); setStudentError("");
    try {
      const updated = await studentApi.update(editTarget.id, form);
      setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
      setModal(null); setForm({}); setEditTarget(null);
    } catch (err) { setStudentError(err.message); }
    finally { setStudentLoading(false); }
  };

  const toggleStudent = async (id) => {
    try {
      const updated = await studentApi.toggleStatus(id);
      setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
    } catch (err) { setStudentError(err.message); }
  };

  const deleteStudent = async (id) => {
    try {
      await studentApi.delete(id);
      setStudents(prev => prev.filter(s => s.id !== id));
      const idx = store.students.findIndex(s => s.id === id);
      if (idx !== -1) store.students.splice(idx, 1);
    } catch (err) { setStudentError(err.message); }
  };

  const addAssignment = () => {
    if (!form.title || !form.subject || !form.deadline) return;
    store.assignments.push({ id: store.nextId++, ...form, postedBy: "admin" });
    setModal(null); setForm({}); refresh();
  };

  const addNote = () => {
    if (!form.title || !form.subject) return;
    store.notes.push({ id: store.nextId++, ...form, date: new Date().toISOString().slice(0, 10), fileName: form.fileName || "", fileURL: null, postedBy: "admin" });
    setModal(null); setForm({}); refresh();
  };

  const addReminder = () => {
    if (!form.title || !form.description || !form.date) return;
    store.reminders.push({ id: store.nextId++, ...form, postedBy: "admin" });
    setModal(null); setForm({}); refresh();
  };

  const inputCls = "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const btnPrimary = "w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm transition mt-2";

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">E</div>
            <span className="font-bold text-lg text-gray-900">EduPortal</span>
            <span className="ml-2 bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded-full">Admin</span>
          </div>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">
              <div className="w-7 h-7 bg-linear-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="text-sm">
                <p className="font-semibold text-gray-800 leading-none">{getGreeting()}, {name}!</p>
                <p className="text-gray-400 text-xs">Administrator</p>
              </div>
            </div>
            <button onClick={logout} className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-500 font-medium px-4 py-2 rounded-xl text-sm transition-colors">
              <FiLogOut /> Sign out
            </button>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden text-gray-600 text-2xl" onClick={() => setMobileOpen(o => !o)}>
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">{getGreeting()}, {name}!</p>
                <p className="text-gray-400 text-xs">Administrator</p>
              </div>
            </div>
            <button onClick={logout} className="w-full flex items-center gap-2 justify-center bg-red-50 hover:bg-red-100 text-red-500 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors">
              <FiLogOut /> Sign out
            </button>
          </div>
        )}
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 mt-1">Manage all portal data from one place.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Teachers", count: teachers.length, icon: <FiUsers />, color: "blue" },
            { label: "Students", count: students.length, icon: <FiUsers />, color: "green" },
            { label: "Assignments", count: store.assignments.length, icon: <FiFileText />, color: "orange" },
            { label: "Notes", count: store.notes.length, icon: <FiBookOpen />, color: "purple" },
            { label: "Reminders", count: store.reminders.length, icon: <FiBell />, color: "red" },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-${s.color}-600 bg-${s.color}-50 text-lg`}>{s.icon}</div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{s.count}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition ${tab === t ? "bg-blue-600 text-white shadow" : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">

          {/* Teachers */}
          {tab === "Teachers" && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-gray-800">Teachers ({teachers.length})</h2>
                <button onClick={() => { setModal("teacher"); setForm({}); setTeacherError(""); }} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition">
                  <FiPlus /> Add Teacher
                </button>
              </div>
              {teacherError && <p className="text-red-500 text-sm mb-3">{teacherError}</p>}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-semibold">Name</th><th className="pb-3 font-semibold">Username</th>
                    <th className="pb-3 font-semibold">Subject</th><th className="pb-3 font-semibold">Email</th>
                    <th className="pb-3 font-semibold">Status</th><th className="pb-3"></th>
                  </tr></thead>
                  <tbody>{teachers.map(t => (
                    <tr key={t.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 font-medium text-gray-800">{t.name}</td>
                      <td className="py-3 text-gray-600">{t.username}</td>
                      <td className="py-3 text-gray-600">{t.subject}</td>
                      <td className="py-3 text-gray-600">{t.email}</td>
                      <td className="py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          t.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-red-500"
                        }`}>{t.status}</span></td>
                      <td className="py-3">
                        <div className="flex items-center justify-end gap-3">
                          <button onClick={() => { setEditTarget(t); setForm({ name: t.name, username: t.username, subject: t.subject, email: t.email }); setModal("edit-teacher"); setTeacherError(""); }} className="text-blue-400 hover:text-blue-600 transition"><FiEdit2 /></button>
                          <button onClick={() => toggleTeacher(t.id)} className={`transition ${t.status === "active" ? "text-green-500 hover:text-green-700" : "text-red-400 hover:text-red-600"}`}>
                            {t.status === "active" ? <FiToggleRight size={18} /> : <FiToggleLeft size={18} />}
                          </button>
                          <button onClick={() => deleteTeacher(t.id)} className="text-red-400 hover:text-red-600 transition"><FiTrash2 /></button>
                        </div>
                      </td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </>
          )}

          {/* Students */}
          {tab === "Students" && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-gray-800">Students ({students.length})</h2>
                <button onClick={() => { setModal("student"); setForm({}); setStudentError(""); }} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition">
                  <FiPlus /> Add Student
                </button>
              </div>
              {studentError && <p className="text-red-500 text-sm mb-3">{studentError}</p>}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-semibold">Name</th><th className="pb-3 font-semibold">Username</th>
                    <th className="pb-3 font-semibold">Email</th><th className="pb-3 font-semibold">Status</th><th className="pb-3"></th>
                  </tr></thead>
                  <tbody>{students.map(s => (
                    <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 font-medium text-gray-800">{s.name}</td>
                      <td className="py-3 text-gray-600">{s.username}</td>
                      <td className="py-3 text-gray-600">{s.email}</td>
                      <td className="py-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          s.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                        }`}>{s.status}</span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center justify-end gap-3">
                          <button onClick={() => { setEditTarget(s); setForm({ name: s.name, username: s.username, email: s.email }); setModal("edit-student"); setStudentError(""); }} className="text-blue-400 hover:text-blue-600 transition"><FiEdit2 /></button>
                          <button onClick={() => toggleStudent(s.id)} className={`transition ${s.status === "active" ? "text-green-500 hover:text-green-700" : "text-gray-400 hover:text-gray-600"}`}>
                            {s.status === "active" ? <FiToggleRight size={18} /> : <FiToggleLeft size={18} />}
                          </button>
                          <button onClick={() => deleteStudent(s.id)} className="text-red-400 hover:text-red-600 transition"><FiTrash2 /></button>
                        </div>
                      </td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </>
          )}

          {/* Assignments */}
          {tab === "Assignments" && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-gray-800">Assignments ({store.assignments.length})</h2>
                <button onClick={() => { setModal("assignment"); setForm({}); }} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition">
                  <FiPlus /> Add Assignment
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-semibold">Title</th><th className="pb-3 font-semibold">Subject</th>
                    <th className="pb-3 font-semibold">Deadline</th><th className="pb-3 font-semibold">Posted By</th><th className="pb-3"></th>
                  </tr></thead>
                  <tbody>{store.assignments.map(a => (
                    <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 font-medium text-gray-800">{a.title}</td>
                      <td className="py-3 text-gray-600">{a.subject}</td>
                      <td className="py-3 text-gray-600">{a.deadline}</td>
                      <td className="py-3 text-gray-600">{a.postedBy}</td>
                      <td className="py-3 text-right"><button onClick={() => deleteItem(store.assignments, a.id)} className="text-red-400 hover:text-red-600 transition"><FiTrash2 /></button></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </>
          )}

          {/* Notes */}
          {tab === "Notes" && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-gray-800">Notes ({store.notes.length})</h2>
                <button onClick={() => { setModal("note"); setForm({}); }} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition">
                  <FiPlus /> Add Note
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-semibold">Title</th><th className="pb-3 font-semibold">Subject</th>
                    <th className="pb-3 font-semibold">Date</th><th className="pb-3 font-semibold">Posted By</th><th className="pb-3"></th>
                  </tr></thead>
                  <tbody>{store.notes.map(n => (
                    <tr key={n.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 font-medium text-gray-800">{n.title}</td>
                      <td className="py-3 text-gray-600">{n.subject}</td>
                      <td className="py-3 text-gray-600">{n.date}</td>
                      <td className="py-3 text-gray-600">{n.postedBy}</td>
                      <td className="py-3 text-right"><button onClick={() => deleteItem(store.notes, n.id)} className="text-red-400 hover:text-red-600 transition"><FiTrash2 /></button></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </>
          )}

          {/* Reminders */}
          {tab === "Reminders" && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-gray-800">Reminders ({store.reminders.length})</h2>
                <button onClick={() => { setModal("reminder"); setForm({}); }} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition">
                  <FiPlus /> Add Reminder
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-gray-500 border-b border-gray-100">
                    <th className="pb-3 font-semibold">Title</th><th className="pb-3 font-semibold">Description</th>
                    <th className="pb-3 font-semibold">Date</th><th className="pb-3 font-semibold">Posted By</th><th className="pb-3"></th>
                  </tr></thead>
                  <tbody>{store.reminders.map(r => (
                    <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 font-medium text-gray-800">{r.title}</td>
                      <td className="py-3 text-gray-600">{r.description}</td>
                      <td className="py-3 text-gray-600">{r.date}</td>
                      <td className="py-3 text-gray-600">{r.postedBy}</td>
                      <td className="py-3 text-right"><button onClick={() => deleteItem(store.reminders, r.id)} className="text-red-400 hover:text-red-600 transition"><FiTrash2 /></button></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      {modal === "teacher" && (
        <Modal title="Add Teacher" onClose={() => { setModal(null); setTeacherError(""); }}>
          <div className="space-y-3">
            {teacherError && <p className="text-red-500 text-sm">{teacherError}</p>}
            <input className={inputCls} placeholder="Full Name" onChange={e => set("name", e.target.value)} />
            <input className={inputCls} placeholder="Username" onChange={e => set("username", e.target.value)} />
            <input className={inputCls} placeholder="Password" type="password" onChange={e => set("password", e.target.value)} />
            <input className={inputCls} placeholder="Subject" onChange={e => set("subject", e.target.value)} />
            <input className={inputCls} placeholder="Email (optional)" onChange={e => set("email", e.target.value)} />
            <button className={btnPrimary} onClick={addTeacher} disabled={teacherLoading}>
              {teacherLoading ? "Adding..." : "Add Teacher"}
            </button>
          </div>
        </Modal>
      )}

      {modal === "edit-teacher" && (
        <Modal title="Edit Teacher" onClose={() => { setModal(null); setTeacherError(""); setEditTarget(null); }}>
          <div className="space-y-3">
            {teacherError && <p className="text-red-500 text-sm">{teacherError}</p>}
            <input className={inputCls} placeholder="Full Name" defaultValue={form.name} onChange={e => set("name", e.target.value)} />
            <input className={inputCls} placeholder="Username" defaultValue={form.username} onChange={e => set("username", e.target.value)} />
            <input className={inputCls} placeholder="New Password (leave blank to keep)" type="password" onChange={e => set("password", e.target.value)} />
            <input className={inputCls} placeholder="Subject" defaultValue={form.subject} onChange={e => set("subject", e.target.value)} />
            <input className={inputCls} placeholder="Email" defaultValue={form.email} onChange={e => set("email", e.target.value)} />
            <button className={btnPrimary} onClick={updateTeacher} disabled={teacherLoading}>
              {teacherLoading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </Modal>
      )}

      {modal === "student" && (
        <Modal title="Add Student" onClose={() => { setModal(null); setStudentError(""); }}>
          <div className="space-y-3">
            {studentError && <p className="text-red-500 text-sm">{studentError}</p>}
            <input className={inputCls} placeholder="Full Name" onChange={e => set("name", e.target.value)} />
            <input className={inputCls} placeholder="Username" onChange={e => set("username", e.target.value)} />
            <input className={inputCls} placeholder="Password" type="password" onChange={e => set("password", e.target.value)} />
            <input className={inputCls} placeholder="Email (optional)" onChange={e => set("email", e.target.value)} />
            <button className={btnPrimary} onClick={addStudent} disabled={studentLoading}>
              {studentLoading ? "Adding..." : "Add Student"}
            </button>
          </div>
        </Modal>
      )}

      {modal === "edit-student" && (
        <Modal title="Edit Student" onClose={() => { setModal(null); setStudentError(""); setEditTarget(null); }}>
          <div className="space-y-3">
            {studentError && <p className="text-red-500 text-sm">{studentError}</p>}
            <input className={inputCls} placeholder="Full Name" defaultValue={form.name} onChange={e => set("name", e.target.value)} />
            <input className={inputCls} placeholder="Username" defaultValue={form.username} onChange={e => set("username", e.target.value)} />
            <input className={inputCls} placeholder="New Password (leave blank to keep)" type="password" onChange={e => set("password", e.target.value)} />
            <input className={inputCls} placeholder="Email" defaultValue={form.email} onChange={e => set("email", e.target.value)} />
            <button className={btnPrimary} onClick={updateStudent} disabled={studentLoading}>
              {studentLoading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </Modal>
      )}

      {modal === "assignment" && (
        <Modal title="Add Assignment" onClose={() => setModal(null)}>
          <div className="space-y-3">
            <input className={inputCls} placeholder="Title" onChange={e => set("title", e.target.value)} />
            <input className={inputCls} placeholder="Subject" onChange={e => set("subject", e.target.value)} />
            <input className={inputCls} type="date" onChange={e => set("deadline", e.target.value)} />
            <button className={btnPrimary} onClick={addAssignment}>Add Assignment</button>
          </div>
        </Modal>
      )}

      {modal === "note" && (
        <Modal title="Add Note" onClose={() => setModal(null)}>
          <div className="space-y-3">
            <input className={inputCls} placeholder="Title" onChange={e => set("title", e.target.value)} />
            <input className={inputCls} placeholder="Subject" onChange={e => set("subject", e.target.value)} />
            <input className={inputCls} placeholder="File Name (optional)" onChange={e => set("fileName", e.target.value)} />
            <button className={btnPrimary} onClick={addNote}>Add Note</button>
          </div>
        </Modal>
      )}

      {modal === "reminder" && (
        <Modal title="Add Reminder" onClose={() => setModal(null)}>
          <div className="space-y-3">
            <input className={inputCls} placeholder="Title" onChange={e => set("title", e.target.value)} />
            <input className={inputCls} placeholder="Description" onChange={e => set("description", e.target.value)} />
            <input className={inputCls} type="date" onChange={e => set("date", e.target.value)} />
            <button className={btnPrimary} onClick={addReminder}>Add Reminder</button>
          </div>
        </Modal>
      )}
    </div>
  );
}