import { Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext.jsx";

function ProtectedRoute({ children, allowedRoles, guestOnly = false }) {
  const { user, isAuthenticated, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <p>Chargement...</p>;
  }
  // only visitors can access the login page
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
  // user must be authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // check user role
  const role = user?.role?.toLowerCase();
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return children;
}

export default ProtectedRoute;
