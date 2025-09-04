import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import './Header.css';


const Header = () => {
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      {user && (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/tasks">Tasks</Link>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  );
};

export default Header;
