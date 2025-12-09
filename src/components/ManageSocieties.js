
import React, { useEffect, useContext } from "react";
import societyContext from "../contexts/SocietyContext";
import NewSocietyCard from "./NewSocietyCard";

function ManageSocieties() {
  const { societies, getAll } = useContext(societyContext);

  useEffect(() => {
    getAll();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
        padding: "30px 20px",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#111827",
              marginBottom: "6px",
            }}
          >
            Manage Societies
          </h1>
          <p style={{ color: "#6b7280", fontSize: "15px" }}>
            Total: {societies.length} {societies.length === 1 ? "society" : "societies"}
          </p>
        </div>

        {/* List */}
        <div>
          {societies.length > 0 ? (
            societies.map((society) => (
              <NewSocietyCard
                key={society._id}
                id={society._id}
                name={society.name}
                tagline={society.tagline}
              />
            ))
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "50px 20px",
                backgroundColor: "white",
                borderRadius: "10px",
                border: "1px dashed #d1d5db",
              }}
            >
              <p style={{ fontSize: "18px", color: "#9ca3af" }}>
                No societies found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageSocieties;