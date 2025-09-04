import React, { createContext, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => localStorage.getItem("user") || null);

  const login = async (email, password) => {
    try {
      const { data } = await API.post("/auth/login", { email, password });
      console.log("Login Response:", data); // debug

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", data.user?.name || "Admin");
      setUser(data.user?.name || "Admin");

      toast.success("Login successful");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
