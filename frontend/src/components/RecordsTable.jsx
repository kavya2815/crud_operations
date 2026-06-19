import React from "react";

const RecordsTable = ({ records = [], onDelete }) => {
  return (
    <table style={{ width: "100%", marginTop: "20px", background: "#fff" }}>

      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Category</th>
          <th>Title</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {records.length > 0 ? (
          records.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.full_name}</td>
              <td>{item.email}</td>
              <td>{item.category_name}</td>
              <td>{item.title}</td>
              <td>{item.status}</td>
              <td>
                <button
                  onClick={() => onDelete(item.id)}
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
              No Records Found
            </td>
          </tr>
        )}

      </tbody>

    </table>
  );
};

export default RecordsTable;