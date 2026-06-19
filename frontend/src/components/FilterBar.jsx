import React from "react";

const FilterBar = ({
  status,
  setStatus,
  category,
  setCategory
}) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap"
      }}
    >
      {/* Status Filter */}

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #E5E7EB",
          minWidth: "170px",
          background: "#fff",
          fontSize: "15px",
          cursor: "pointer"
        }}
      >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
      </select>

      {/* Category Filter */}

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #E5E7EB",
          minWidth: "190px",
          background: "#fff",
          fontSize: "15px",
          cursor: "pointer"
        }}
      >
        <option value="">All Categories</option>
        <option value="Development">Development</option>
        <option value="Testing">Testing</option>
        <option value="Finance">Finance</option>
        <option value="Marketing">Marketing</option>
        <option value="Support">Support</option>
        <option value="Human Resources">Human Resources</option>
      </select>
    </div>
  );
};

export default FilterBar;