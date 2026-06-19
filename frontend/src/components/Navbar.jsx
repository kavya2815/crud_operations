import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {

  const navigate = useNavigate();

  // ✅ SAFE USER PARSING (prevents blank page crash)
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });

  };

  return (

    <div className="navbar">

      {/* LEFT */}
      <div className="navbar-left">
        <h3>🚀 Advanced CRUD Dashboard</h3>
        <p>Full Stack Management System</p>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">

        {/* AVATAR */}
        <div className="navbar-avatar">
          {user?.name
            ? user.name.charAt(0).toUpperCase()
            : "A"}
        </div>

        {/* USER INFO */}
        <div className="navbar-user">
          <div className="navbar-user-name">
            {user?.name || "Administrator"}
          </div>
          <div className="navbar-user-email">
            {user?.email || "admin@gmail.com"}
          </div>
        </div>

        {/* LOGOUT */}
        <button
          className="navbar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>

  );
};

export default Navbar;