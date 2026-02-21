import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const login = (email, password, role) => {

    if (email && password) {

      const loggedUser = { email, role };

      setUser(loggedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(loggedUser)
      );

      // redirect manually
      window.location.href =
        role === "admin" ? "/admin" : "/";

    }

  };

  const logout = () => {

    setUser(null);

    localStorage.removeItem("user");

    window.location.href = "/login";

  };

  return (

    <AuthContext.Provider value={{ user, login, logout }}>

      {children}

    </AuthContext.Provider>

  );

}