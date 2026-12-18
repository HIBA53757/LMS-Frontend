import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectToken } from "../features/auth/authSelectors.js";
import { getCourseProgression } from "../services/api.js";

function CoursePlayerPage() {
  const { courseId } = useParams();
  const token = useSelector(selectToken);

  const [progression, setProgression] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProgression() {
      try {
        setLoading(true);
        setError(null);

        const data = await getCourseProgression(courseId, token);
        setProgression(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) fetchProgression();
  }, [courseId, token]);

  if (loading) return <p>Loading course...</p>;
  if (error) return <p>{error}</p>;
  if (!progression) return <p>No course progression found.</p>;

  return (
    <div>
      <h1>My Course</h1>
      <h2>Progress: {progression.percent}%</h2>
      <h2>Course Modules</h2>

      {progression.modules.map((module) => (
        <article key={module.id}>
          <h3>{module.title}</h3>
          <p>Position: {module.position}</p>
          <p>Status: {module.status}</p>
        </article>
      ))}
    </div>
  );
}

export default CoursePlayerPage;