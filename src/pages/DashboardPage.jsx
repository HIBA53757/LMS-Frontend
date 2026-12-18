import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice.js";
import { selectToken } from "../features/auth/authSelectors.js";
import { getMyEnrollments } from "../services/api.js";

function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = useSelector(selectToken);

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEnrollments() {
      try {
        const data = await getMyEnrollments(token);
        setEnrollments(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) fetchEnrollments();
  }, [token]);

  function handleLogout() {
    localStorage.removeItem("token");
    dispatch(logout());
    navigate("/login", { replace: true });
  }

  return (
    <div>
      <h1>My Learning Dashboard</h1>

      <button onClick={handleLogout}>Logout</button>

      <h2>My Enrolled Courses</h2>

      {loading && <p>Loading your courses...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && enrollments.length === 0 && (
        <p>You are not enrolled in any courses yet.</p>
      )}

      {!loading && !error && enrollments.map((enrollment) => (
        <article key={enrollment._id}>
          <h3>{enrollment.course?.title}</h3>
          <p>{enrollment.course?.description}</p>
          <p>Enrollment status: {enrollment.status}</p>

          {enrollment.course && (
            <Link to={`/learn/${enrollment.course._id}`}>
              Continue learning
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}

export default DashboardPage;