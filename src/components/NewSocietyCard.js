import React, { useState, useContext } from 'react';
import societyContext from "../contexts/SocietyContext";
import UpdateSociety from './UpdateSociety';

const NewSocietyCard = ({ id, name, tagline }) => {
  const { deleteSociety } = useContext(societyContext);
  const [show, setShow] = useState(false);

  const handleDelete = () => {
    if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
      deleteSociety(id);
    }
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "10px",
          padding: "16px 20px",
          margin: "8px 0",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.12)"}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)"}
      >
        {/* Society Name & Tagline */}
        <div>
          <div style={{ fontSize: "17px", fontWeight: "600", color: "#111827" }}>
            {name}
          </div>
          <div style={{ fontSize: "14px", color: "#6b7280", marginTop: "4px" }}>
            {tagline || <em>No tagline</em>}
          </div>
        </div>

        {/* Action Icons */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            onClick={handleDelete}
            style={{
              cursor: "pointer",
              padding: "10px",
              backgroundColor: "#fef2f2",
              borderRadius: "8px",
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#fee2e2"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#fef2f2"}
            title="Delete"
          >
            <i className="fa fa-trash" style={{ color: "#dc2626", fontSize: "18px" }}></i>
          </div>

          <div
            onClick={() => setShow(true)}
            style={{
              cursor: "pointer",
              padding: "10px",
              backgroundColor: "#eef2ff",
              borderRadius: "8px",
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e0e7ff"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#eef2ff"}
            title="Edit"
          >
            <i className="fas fa-edit" style={{ color: "#4f46e5", fontSize: "18px" }}></i>
          </div>
        </div>
      </div>

      {/* Update Modal */}
      {show && (
        <UpdateSociety
          show={show}
          onClose={() => setShow(false)}
          id={id}
          name={name}
          tagline={tagline}
          imgURL={null}
        />
      )}
    </>
  );
};

export default NewSocietyCard;