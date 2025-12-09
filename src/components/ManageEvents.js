// export default ManageEvents;
import { useEffect, useContext } from "react";
import eventContext from "../contexts/EventContext";
import NewEventCard from "./NewEventCard";

function ManageEvents() {
  const { events, getAllEvents } = useContext(eventContext);

  useEffect(() => {
    getAllEvents();
  }, []);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb", padding: "30px 20px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "700", color: "#111827", marginBottom: "6px" }}>
            Manage Events
          </h1>
          <p style={{ color: "#6b7280", fontSize: "15px" }}>
            Total: {events.length} {events.length === 1 ? "event" : "events"}
          </p>
        </div>

        {/* Events List */}
        <div>
          {events.length > 0 ? (
            events.map((event) => <NewEventCard key={event._id} event={event} />)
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
              <p style={{ fontSize: "18px", color: "#9ca3af" }}>No events scheduled</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageEvents;
