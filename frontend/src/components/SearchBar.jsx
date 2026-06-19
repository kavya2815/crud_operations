import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <div
      style={{
        flex: 1,
        minWidth: "280px"
      }}
    >
      <input
        type="text"
        placeholder="🔍 Search by Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "14px",
          border: "1px solid #E5E7EB",
          borderRadius: "10px",
          outline: "none",
          fontSize: "15px",
          background: "#FFFFFF",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
        }}
      />
    </div>
  );
};

export default SearchBar;