import React, { useState, useContext } from "react";
import eventContext from "../contexts/EventContext";

function AddEvent() {
  const { addEvent } = useContext(eventContext);

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.date) {
      alert("Please select a valid date");
      return;
    }

    const dateObj = new Date(formData.date);
    if (isNaN(dateObj.getTime())) {
      alert("Invalid date selected");
      return;
    }

    await addEvent(
      formData.title,
      formData.description,
      dateObj,
      formData.location,
      file
    );

    // Reset form
    setFormData({ title: "", date: "", location: "", description: "" });
    setFile(null);
    e.target.reset(); // clears file input too
  };

  return (
    <div style={{ padding: "2rem 1rem", minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <h4
          style={{
            fontSize: "1.75rem",
            fontWeight: "700",
            color: "#111827",
            marginBottom: "0.5rem",
          }}
        >
          Add New Event
        </h4>
        <p style={{ color: "#6b7280", fontSize: "0.95rem", marginBottom: "2rem" }}>
          Fill in the details to create a new event
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "white",
            padding: "2rem",
            borderRadius: "12px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
          }}
        >
          {/* Event Title */}
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: "0.5rem",
              }}
            >
              Event Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g. Annual Tech Fest 2025"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                fontSize: "0.95rem",
                borderRadius: "8px",
                border: "1px solid #d0d4dc",
                outline: "none",
              }}
            />
          </div>

          {/* Date */}
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: "0.5rem",
              }}
            >
              Event Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                fontSize: "0.95rem",
                borderRadius: "8px",
                border: "1px solid #d0d4dc",
                outline: "none",
              }}
            />
          </div>

          {/* Location */}
          <div style={{ marginBottom: "1.25rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: "0.5rem",
              }}
            >
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="e.g. Main Auditorium, Campus"
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                fontSize: "0.95rem",
                borderRadius: "8px",
                border: "1px solid #d0d4dc",
                outline: "none",
              }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: "0.5rem",
              }}
            >
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Brief description of the event..."
              style={{
                width: "100%",
                padding: "0.75rem 1rem",
                fontSize: "0.95rem",
                borderRadius: "8px",
                border: "1px solid #d0d4dc",
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>

          {/* Image Upload */}
          <div style={{ marginBottom: "2rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#1f2937",
                marginBottom: "0.5rem",
              }}
            >
              Event Image (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{
                width: "100%",
                padding: "0.75rem",
                fontSize: "0.95rem",
                borderRadius: "8px",
                border: "1px solid #d0d4dc",
                backgroundColor: "#f9fafb",
              }}
            />
            {file && (
              <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#10b981" }}>
                Selected: {file.name}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "0.9rem",
              fontSize: "1rem",
              fontWeight: "600",
              color: "white",
              backgroundColor: "#4f46e5",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#4338ca")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#4f46e5")}
          >
            Add Event
          </button>
        </form>
      </div>
<style>{`
  input:focus,
  textarea:focus {
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
  }
`}</style>

    </div>
  );
}

export default AddEvent;