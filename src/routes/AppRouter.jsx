import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../components/layout/AdminLayout.jsx";
import Login from "../components/auth/Login.jsx";

import CoursesPage from "../pages/CoursesPage.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";
import CourseDetailPage from "../pages/CoursesDetailPage.jsx";
import CoursePlayerPage from "../pages/CoursePlayerPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

function AppRouter() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Navigate to="/courses" replace />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:courseId" element={<CourseDetailPage />} />
     
      {/* Login */}
      <Route
        path="/login"
        element={
          <ProtectedRoute guestOnly>
            <Login />
          </ProtectedRoute>
        }
      />

      {/* Learner routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={["learner"]}>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/learn/:courseId"
        element={
          <ProtectedRoute allowedRoles={["learner"]}>
            <CoursePlayerPage />
          </ProtectedRoute>
        }
      />

      {/* Admin routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="courses" element={<CoursesPage />} />
      </Route>

      {/* Other routes */}
      <Route path="/unauthorized" element={<h1>403 - Accès refusé</h1>} />
      <Route path="*" element={<h1>404 - Page not found</h1>} />
    </Routes>
  );
}

export default AppRouter;
