import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const rawToken = localStorage.getItem("token");
const storedToken =
  rawToken && rawToken !== "undefined" ? rawToken : null;


  let storedUser = null;
  try {
    const rawUser = localStorage.getItem("user");
    storedUser = rawUser ? JSON.parse(rawUser) : null;
  } catch (e) {
    console.error("Invalid user in localStorage");
    localStorage.removeItem("user");
  }

  const [token, setToken] = useState(storedToken);
  const [user, setUser] = useState(storedUser);
  const [searchTerm, setSearchTerm] = useState("");

  const login = (jwt, userData) => {
  if (!jwt || jwt === "undefined") {
    console.error("Invalid token received");
    return;
  }

  localStorage.setItem("token", jwt);
  setToken(jwt);

  if (userData) {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }
};


  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        searchTerm,
        setSearchTerm,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);


