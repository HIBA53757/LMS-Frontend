import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  selectUser,
  selectIsAuthenticated,
  selectLoading,
} from "../features/auth/authSelectors.js";

function ProtectedRoute({ children, allowedRoles, guestOnly = false }) {
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectLoading);
  const location = useLocation();

  if (loading) {
    return <p>Chargement...</p>;
  }

  // Only visitors can access login/register pages
  if (guestOnly) {
    if (isAuthenticated) {
      const role = user?.role?.toLowerCase();

      if (role === "admin") {
        return <Navigate to="/admin/dashboard" replace />;
      }

      if (role === "trainer") {
        return <Navigate to="/trainer/courses" replace />;
      }

      return <Navigate to="/dashboard" replace />;
    }

    return children;
  }

  // User must be authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check user role
  const role = user?.role?.toLowerCase();

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

export default ProtectedRoute;