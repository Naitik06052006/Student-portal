import { Route, Routes, useLocation } from 'react-router-dom';
import LandingPage from "./pages/LandingPage";
import StudentDashboard from "./pages/StudentDashboard";
import Navbar from "./components/Navbar";
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import UploadAssignment from "./pages/UploadAssignment";
import UploadNotes from "./pages/UploadNotes";
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

const noNavbarRoutes = ["/", "/login", "/admin-dashboard"];

const App = () => {
  const location = useLocation();
  const hideNavbar = noNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student-dashboard" element={
          <ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>
        } />
        <Route path="/teacher-dashboard" element={
          <ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute>
        } />
        <Route path="/upload" element={
          <ProtectedRoute role="student"><UploadAssignment /></ProtectedRoute>
        } />
        <Route path="/upload-notes" element={
          <ProtectedRoute role="teacher"><UploadNotes /></ProtectedRoute>
        } />
        <Route path="/admin-dashboard" element={
          <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
        } />
      </Routes>
    </>
  );
};

export default App;
