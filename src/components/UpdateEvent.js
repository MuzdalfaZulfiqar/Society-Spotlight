// export default UpdateEvent;
import React, { useState, useEffect, useContext } from "react";
import eventContext from "../contexts/EventContext";
import Modal from "react-bootstrap/Modal";

function UpdateEvent({ show, handleClose, eventData }) {
  const { updateEvent } = useContext(eventContext);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    image: "",
  });

  const [file, setFile] = useState(null);

  // Populate form when modal opens
  useEffect(() => {
    if (eventData) {
      setFormData({
        title: eventData.title || "",
        description: eventData.description || "",
        date: eventData.date ? eventData.date.split("T")[0] : "",
        location: eventData.location || "",
        image: eventData.image || "",
      });
      setFile(null);
    }
  }, [eventData]);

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

    await updateEvent(
      eventData._id,
      formData.title,
      formData.description,
      dateObj,
      formData.location,
      file || formData.image
    );

    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Update Event</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group my-2">
            <label>Event Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Date */}
          <div className="form-group my-2">
            <label>Event Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Location */}
          <div className="form-group my-2">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          {/* Description */}
          <div className="form-group my-2">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-control"
              rows="4"
              required
            />
          </div>

          {/* Image Upload */}
          <div className="form-group my-2">
            <label>Event Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="form-control"
            />
            {file ? (
              <p style={{ marginTop: "0.5rem", color: "#10b981" }}>
                Selected: {file.name}
              </p>
            ) : formData.image ? (
              <p style={{ marginTop: "0.5rem", color: "#4f46e5" }}>
                Current: {formData.image}
              </p>
            ) : null}
          </div>

          <button type="submit" className="btn btn-primary mt-3 w-100">
            Update Event
          </button>
        </form>
      </Modal.Body>
    </Modal>
  );
}

export default UpdateEvent;
