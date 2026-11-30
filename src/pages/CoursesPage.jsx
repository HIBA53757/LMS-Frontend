import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCourses } from "../services/api.js";

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Catalogue controls
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const [sort, setSort] = useState("date");

  useEffect(() => {
    async function fetchCourses() {
      try {
        const data = await getCourses();
        setCourses(data.filter((course) => course.status === "published"));
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  // Search + filters
  let filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "all" || course.category === category;

    const matchesLevel = level === "all" || course.level === level;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  // Sorting
  filteredCourses = [...filteredCourses].sort((a, b) => {
    if (sort === "date") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sort === "popularity") {
      return (b.enrollmentsCount || 0) - (a.enrollmentsCount || 0);
    }

    return 0;
  });

  const categories = [
    ...new Set(courses.map((course) => course.category).filter(Boolean)),
  ];

  const levels = [
    ...new Set(courses.map((course) => course.level).filter(Boolean)),
  ];

  if (loading) return <p>Chargement des cours...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Catalogue des cours</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Rechercher un cours..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {/* Category filter */}
      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="all">Toutes les catégories</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      {/* Level filter */}
      <select value={level} onChange={(event) => setLevel(event.target.value)}>
        <option value="all">Tous les niveaux</option>
        {levels.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      {/* Sorting */}
      <select value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="date">Plus récents</option>
        <option value="popularity">Plus populaires</option>
      </select>
      {/* Courses */}
      {filteredCourses.length === 0 ? (
        <p>Aucun cours disponible.</p>
      ) : (
        filteredCourses.map((course) => (
          <article key={course._id}>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <p>Catégorie : {course.category}</p>
            <p>Niveau : {course.level}</p>

            <Link to={`/courses/${course._id}`}>Voir les détails</Link>
          </article>
        ))
      )}
    </div>
  );
}

export default CoursesPage;
