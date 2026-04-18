import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const loggedIn = localStorage.getItem("loggedIn");
  const userRole = localStorage.getItem("role");

  if (!loggedIn || userRole !== role) {
    return <Navigate to="/login" />;
  }

  return children;
}
