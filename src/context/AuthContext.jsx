import { createContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  const isAuthenticated = !!token;

  function login(data) {
    const newToken = data.token;
    const newUser = data.data.user;

    setToken(newToken);
    setUser(newUser);

    localStorage.setItem("token", newToken);
  }

  function logout() {
    setUser(null);
    setToken(null);

    localStorage.removeItem("token");
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated,
        loading,
        setLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;