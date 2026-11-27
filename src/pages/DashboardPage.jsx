import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext.jsx";

function DashboardPage() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }
  return (
    <>
      <h1>Dashboard Page</h1>
      <button onClick={handleLogout}>Logout</button>
    </>
  );
}
export default DashboardPage;
