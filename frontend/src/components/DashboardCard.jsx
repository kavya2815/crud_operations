import React from "react";
import "../styles/dashboard.css";

const DashboardCard = ({ analytics }) => {

  const cards = [
    { title: "Total Records", value: analytics?.total, color: "#2563EB" },
    { title: "Active Records", value: analytics?.active, color: "#10B981" },
    { title: "Completed", value: analytics?.completed, color: "#F59E0B" },
    { title: "Pending", value: analytics?.pending, color: "#EF4444" }
  ];

  return (
    <div className="card-grid">

      {cards.map((card, i) => (
        <div
          key={i}
          className="dashboard-card"
          style={{ borderLeft: `5px solid ${card.color}` }}
        >
          <h2>{card.value || 0}</h2>
          <p>{card.title}</p>
        </div>
      ))}

    </div>
  );
};

export default DashboardCard;