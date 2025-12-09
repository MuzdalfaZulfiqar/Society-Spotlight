// export default NewEventCard;
import React, { useState, useContext } from "react";
import eventContext from "../contexts/EventContext";
import UpdateEvent from "./UpdateEvent";

const NewEventCard = ({ event }) => {
  const { deleteEvent } = useContext(eventContext);
  const [show, setShow] = useState(false);

  const handleDelete = () => {
    if (window.confirm(`Delete event "${event.title}"? This cannot be undone.`)) {
      deleteEvent(event._id);
    }
  };

  const formattedDate = event.date
    ? new Date(event.date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "No date";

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
          padding: "18px 22px",
          margin: "10px 0",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.12)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)")
        }
      >
        {/* Event Info */}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "17px", fontWeight: "600", color: "#111827" }}>
            {event.title}
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#6b7280",
              marginTop: "6px",
              lineHeight: "1.4",
            }}
          >
            {event.description || <em>No description</em>}
          </div>
          <div style={{ marginTop: "10px", fontSize: "14px", color: "#4b5563" }}>
            <strong>Date:</strong> {formattedDate} | <strong>Location:</strong>{" "}
            {event.location || "Not specified"}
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
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fee2e2")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fef2f2")}
            title="Delete Event"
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
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e0e7ff")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#eef2ff")}
            title="Edit Event"
          >
            <i className="fas fa-edit" style={{ color: "#4f46e5", fontSize: "18px" }}></i>
          </div>
        </div>
      </div>

      {/* Update Modal */}
      <UpdateEvent show={show} handleClose={() => setShow(false)} eventData={event} />
    </>
  );
};

export default NewEventCard;
