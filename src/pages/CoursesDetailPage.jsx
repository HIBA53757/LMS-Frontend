import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCourseById } from "../services/api.js";

function CourseDetailPage() {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCourse() {
      try {
        const data = await getCourseById(courseId);
        setCourse(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCourse();
  }, [courseId]);

  if (loading) return <p>Chargement du cours...</p>;
  if (error) return <p>{error}</p>;
  if (!course) return <p>Cours introuvable.</p>;

  return (
    <div>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p>Catégorie : {course.category}</p>
      <p>Niveau : {course.level}</p>
      <p>Durée : {course.estimatedDuration} heures</p>
    </div>
  );
}

export default CourseDetailPage;