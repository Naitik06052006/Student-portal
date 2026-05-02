import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { FiMenu, FiX, FiLogOut, FiHome, FiUpload, FiBookOpen } from "react-icons/fi";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function Navbar() {
  const name = localStorage.getItem("name") || "there";
  const role = localStorage.getItem("role");
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const studentLinks = [
    { to: "/student-dashboard", label: "My Dashboard", icon: <FiHome /> },
    { to: "/upload", label: "Submit Assignment", icon: <FiUpload /> },
  ];
  const teacherLinks = [
    { to: "/teacher-dashboard", label: "My Dashboard", icon: <FiHome /> },
    { to: "/upload-notes", label: "Upload Notes", icon: <FiBookOpen /> },
  ];
  const adminLinks = [
    { to: "/admin-dashboard", label: "Admin Panel", icon: <FiHome /> },
  ];
  const links = role === "teacher" ? teacherLinks : role === "admin" ? adminLinks : studentLinks;
  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link
          to={role === "teacher" ? "/teacher-dashboard" : role === "admin" ? "/admin-dashboard" : "/student-dashboard"}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">E</div>
          <span className="font-bold text-lg text-gray-900">EduPortal</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(l.to)
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {l.icon} {l.label}
            </Link>
          ))}
        </nav>

        {/* Right side — greeting + logout */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="text-sm">
              <p className="font-semibold text-gray-800 leading-none">{getGreeting()}, {name}!</p>
              <p className="text-gray-400 text-xs capitalize">{role}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-500 font-medium px-4 py-2 rounded-xl text-sm transition-colors"
          >
            <FiLogOut /> Sign out
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-gray-600 text-2xl" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-2 animate-fade-in">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive(l.to) ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {l.icon} {l.label}
            </Link>
          ))}
          <div className="border-t border-gray-100 pt-3 mt-3">
            <div className="flex items-center gap-3 px-4 py-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                {name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">{getGreeting()}, {name}!</p>
                <p className="text-gray-400 text-xs capitalize">{role}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 justify-center bg-red-50 hover:bg-red-100 text-red-500 font-medium px-4 py-2.5 rounded-xl text-sm transition-colors"
            >
              <FiLogOut /> Sign out
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
