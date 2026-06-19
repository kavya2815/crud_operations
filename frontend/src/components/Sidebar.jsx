import React from "react";

const Sidebar = () => {
  return (
    <div
      style={{
        width: "250px",
        background: "#1E293B",
        color: "#fff",
        minHeight: "100vh",
        padding: "25px 20px",
        position: "fixed",
        left: 0,
        top: 0,
        boxShadow: "2px 0 10px rgba(0,0,0,0.1)"
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#60A5FA"
        }}
      >
        🚀 Admin Panel
      </h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0
        }}
      >
        <li
          style={{
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
            background: "#2563EB",
            cursor: "pointer"
          }}
        >
          🏠 Dashboard
        </li>

        <li
          style={{
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          📄 Records
        </li>

        <li
          style={{
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          📊 Analytics
        </li>

        <li
          style={{
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
            cursor: "pointer"
          }}
        >
          👥 Users
        </li>

        <li
          style={{
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
            cursor: "pointer",
            background: "#EF4444"
          }}
        >
          🚪 Logout
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;