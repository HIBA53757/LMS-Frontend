import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../components/layout/AdminLayout.jsx";
import Login from "../components/auth/Login.jsx";
import CoursesPage from "../pages/CoursesPage.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";
import CourseDetailPage from "../pages/CourseDetailPage.jsx";

function AppRouter() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/courses" replace />} />
      <Route path="/courses/:courseId" element={<CourseDetailPage />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="courses" element={<CoursesPage />} />
      </Route>
      <Route path="*" element={<h1>404 - Page not found</h1>} />
    </Routes>
  );
}

export default AppRouter;
