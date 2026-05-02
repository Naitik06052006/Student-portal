import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiEye, FiEyeOff, FiUser, FiLock } from "react-icons/fi";
import { store } from "../store";

function buildUsers() {
  const admins  = store.admins.map((u)   => ({ ...u, role: "admin" }));
  const teachers = store.teachers.map((u) => ({ ...u, role: "teacher" }));
  const students = store.students.map((u) => ({ ...u, role: "student" }));
  return [...admins, ...teachers, ...students];
}

export default function Login() {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const users = buildUsers();
    const user = users.find(
      (u) => u.username === username && u.password === password && u.role === role
    );
    if (!user) {
      setError("Hmm, those details don't match. Double-check and try again.");
      return;
    }
    localStorage.setItem("username", user.username);
    localStorage.setItem("name", user.name);
    localStorage.setItem("role", user.role);
    localStorage.setItem("loggedIn", "true");
    if (user.role === "admin")   navigate("/admin-dashboard");
    else if (user.role === "teacher") navigate("/teacher-dashboard");
    else navigate("/student-dashboard");
  };

  return (
    <div className="min-h-screen flex">

      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800 flex-col justify-between p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-900/30 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <Link to="/" className="flex items-center gap-2 relative z-10">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center font-bold text-lg">E</div>
          <span className="font-bold text-xl">EduPortal</span>
        </Link>

        <div className="relative z-10 animate-fade-in-up">
          <h2 className="text-4xl font-extrabold leading-tight mb-4">
            Good to have you back 👋
          </h2>
          <p className="text-blue-200 text-lg leading-relaxed mb-8">
            Your assignments, notes, and reminders are all waiting for you.
          </p>
          <div className="space-y-4">
            {[
              { icon: "📝", text: "See what's due and submit your work" },
              { icon: "📚", text: "Download notes from your teachers" },
              { icon: "🔔", text: "Stay in the loop with reminders" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center text-lg shrink-0">{item.icon}</div>
                <span className="text-blue-100">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-blue-300 text-sm relative z-10">© {new Date().getFullYear()} EduPortal</p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md animate-fade-in-up">

          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
            <span className="font-bold text-xl text-gray-900">EduPortal</span>
          </Link>

          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Welcome back!</h1>
          <p className="text-gray-500 mb-8">Sign in to pick up where you left off.</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Who are you logging in as?</label>
              <select
                className="w-full border border-gray-200 bg-white px-4 py-3 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="">Choose your role</option>
                <option value="admin">🛡️ I'm an admin</option>
                <option value="teacher">👨🏫 I'm a teacher</option>
                <option value="student">🎓 I'm a student</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your username</label>
              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="e.g. student or teacher"
                  className="w-full border border-gray-200 bg-white pl-11 pr-4 py-3 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Your secret password"
                  className="w-full border border-gray-200 bg-white pl-11 pr-12 py-3 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl text-base transition-all hover:scale-[1.02] shadow-lg shadow-blue-200 mt-2"
            >
              Let me in →
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-blue-700 mb-2">🔑 Try it out with these demo accounts</p>
            <div className="grid grid-cols-3 gap-2 text-xs text-blue-600">
              <div className="bg-white rounded-lg p-2.5 border border-blue-100">
                <p className="font-bold mb-1">🛡️ Admin</p>
                <p>user: <span className="font-semibold">admin</span></p>
                <p>pass: <span className="font-semibold">admin123</span></p>
              </div>
              <div className="bg-white rounded-lg p-2.5 border border-blue-100">
                <p className="font-bold mb-1">👨🏫 Teacher</p>
                <p>user: <span className="font-semibold">teacher</span></p>
                <p>pass: <span className="font-semibold">teacher123</span></p>
              </div>
              <div className="bg-white rounded-lg p-2.5 border border-blue-100">
                <p className="font-bold mb-1">🎓 Student</p>
                <p>user: <span className="font-semibold">student</span></p>
                <p>pass: <span className="font-semibold">student123</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
