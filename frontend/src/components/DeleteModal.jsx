import React from "react";

const DeleteModal = ({ isOpen, onClose, onConfirm }) => {

  if (!isOpen) return null;

  return (

    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999
      }}
    >

      <div
        style={{
          width: "420px",
          background: "#fff",
          borderRadius: "15px",
          padding: "30px",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
        }}
      >

        <h2
          style={{
            color: "#EF4444",
            marginBottom: "15px"
          }}
        >
          Delete Record
        </h2>

        <p
          style={{
            color: "#64748B",
            marginBottom: "25px"
          }}
        >
          Are you sure you want to delete this record?
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px"
          }}
        >

          <button
            onClick={onClose}
            style={{
              background: "#CBD5E1",
              color: "#000",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            style={{
              background: "#EF4444",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Delete
          </button>

        </div>

      </div>

    </div>

  );

};

export default DeleteModal;