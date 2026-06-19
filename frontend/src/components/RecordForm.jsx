import React, { useState } from "react";

const RecordForm = ({ onSubmit }) => {

  const [formData, setFormData] = useState({
    user_id: "",
    category_id: "",
    title: "",
    description: "",
    status: "Active"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    onSubmit(formData);

    setFormData({
      user_id: "",
      category_id: "",
      title: "",
      description: "",
      status: "Active"
    });

  };

  return (

    <div
      style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "15px",
        marginBottom: "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
      }}
    >

      <h2
        style={{
          marginBottom: "20px",
          color: "#2563EB"
        }}
      >
        Add New Record
      </h2>

      <form onSubmit={handleSubmit}>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "15px"
          }}
        >

          <input
            type="number"
            name="user_id"
            placeholder="User ID"
            value={formData.user_id}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="category_id"
            placeholder="Category ID"
            value={formData.category_id}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option>Active</option>
            <option>Completed</option>
            <option>Pending</option>
          </select>

        </div>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          required
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ddd"
          }}
        />

        <button
          type="submit"
          style={{
            marginTop: "20px",
            background: "#2563EB",
            color: "#fff",
            padding: "12px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Save Record
        </button>

      </form>

    </div>

  );

};

export default RecordForm;