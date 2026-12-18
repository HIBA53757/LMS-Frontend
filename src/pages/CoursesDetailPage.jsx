import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import {
  selectUser,
  selectToken,
  selectIsAuthenticated,
} from "../features/auth/authSelectors.js";

import {
  getCourseById,
  getMyEnrollments,
  enrollInCourse,
} from "../services/api.js";

function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const user = useSelector(selectUser);
  const token = useSelector(selectToken);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState(null);

  const isLearner = user?.role?.toLowerCase() === "learner";

  useEffect(() => {
    async function fetchCourseData() {
      try {
        const courseData = await getCourseById(courseId);
        setCourse(courseData);

        if (isAuthenticated && isLearner) {
          const enrollments = await getMyEnrollments(token);

          const alreadyEnrolled = enrollments.some(
            (item) =>
              item.course?._id === courseId &&
              item.status === "active"
          );

          setEnrolled(alreadyEnrolled);
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCourseData();
  }, [courseId, token, isAuthenticated, isLearner]);

  async function handleEnroll() {
    try {
      setEnrolling(true);
      setError(null);

      await enrollInCourse(courseId, token);
      setEnrolled(true);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setEnrolling(false);
    }
  }

  if (loading) return <p>Chargement du cours...</p>;
  if (error && !course) return <p>{error}</p>;
  if (!course) return <p>Cours introuvable.</p>;

  return (
    <div>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p>Catégorie : {course.category}</p>
      <p>Niveau : {course.level}</p>
      <p>Durée : {course.estimatedDuration} heures</p>

      {error && <p>{error}</p>}

      {!isAuthenticated && (
        <button
          onClick={() =>
            navigate("/login", {
              state: {
                from: { pathname: `/courses/${courseId}` },
              },
            })
          }
        >
          Connectez-vous pour vous inscrire
        </button>
      )}

      {isLearner && !enrolled && (
        <button onClick={handleEnroll} disabled={enrolling}>
          {enrolling ? "Inscription..." : "S'inscrire au cours"}
        </button>
      )}

      {isLearner && enrolled && (
        <button onClick={() => navigate(`/learn/${courseId}`)}>
          Continuer l'apprentissage
        </button>
      )}
    </div>
  );
}

export default CourseDetailPage;