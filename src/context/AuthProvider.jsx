import { useState } from "react";
import AuthContext from "./AuthContext.jsx";

// Looks for the "user" cookie. Returns the email, or null if there is none.
const getSavedUser = () => {
  const allCookies = document.cookie.split("; ");
  for (const cookie of allCookies) {
    if (cookie.startsWith("user=")) {
      return cookie.replace("user=", "");
    }
  }
  return null;
};

const AuthProvider = ({ children }) => {
  // At start, check the cookie. If it exists, the user is still logged in.
  const [user, setUser] = useState(getSavedUser());

  // Save the email in a cookie for 7 days (604800 seconds)
  const login = (email) => {
    document.cookie = "user=" + email + "; max-age=604800; path=/";
    setUser(email);
  };

  // Delete the cookie
  const logout = () => {
    document.cookie = "user=; max-age=0; path=/";
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;