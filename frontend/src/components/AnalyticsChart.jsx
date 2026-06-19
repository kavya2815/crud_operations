import React from "react";

const AnalyticsChart = ({ analytics }) => {

  const categories = analytics?.categories || {};

  // ✅ convert object → array + sort descending
  const sortedCategories = Object.entries(categories)
    .map(([key, value]) => ({
      name: key,
      count: value
    }))
    .sort((a, b) => b.count - a.count);

  const statuses = [
    { name: "Active", value: analytics.active || 0 },
    { name: "Completed", value: analytics.completed || 0 },
    { name: "Pending", value: analytics.pending || 0 }
  ];

  return (
    <div style={{
      display: "flex",
      gap: "20px",
      marginTop: "20px",
      flexWrap: "wrap"
    }}>

      {/* STATUS */}
      <div style={{
        flex: 1,
        background: "#fff",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <h3>Status Distribution</h3>

        {statuses.map((s, i) => (
          <div key={i} style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px"
          }}>
            <span>{s.name}</span>
            <strong>{s.value}</strong>
          </div>
        ))}
      </div>

      {/* CATEGORY */}
      <div style={{
        flex: 1,
        background: "#fff",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <h3>Category Distribution</h3>

        {sortedCategories.length === 0 ? (
          <p>No category data</p>
        ) : (
          sortedCategories.map((c, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "10px"
            }}>
              <span>{c.name}</span>
              <strong>{c.count}</strong>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default AnalyticsChart;