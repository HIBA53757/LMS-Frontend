import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../../services/api.js";
import { setCredentials } from "../../features/auth/authSlice.js";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await loginUser({ email, password });

      const receivedToken = data.token;
      const receivedUser = data.data.user;

      localStorage.setItem("token", receivedToken);

      dispatch(
        setCredentials({
          user: receivedUser,
          token: receivedToken,
        })
      );

      const role = receivedUser.role?.toLowerCase();
      const from = location.state?.from?.pathname;

      if (from) {
        navigate(from, { replace: true });
      } else if (role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (role === "trainer") {
        navigate("/trainer/courses", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }

      setPassword("");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setPassword("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>EduLearn LMS</h1>
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </main>
  );
}

export default Login;