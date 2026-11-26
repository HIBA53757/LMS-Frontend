import { useNavigate } from "react-router-dom";

function CoursesPage() {
  const navigate = useNavigate();

  function handleClick() {
    navigate("/admin/dashboard");
  }

  return (
    <div>
      <h1>Courses Page</h1>

      <button onClick={handleClick}>
        Go to Dashboard
      </button>
    </div>
  );
}

export default CoursesPage;