
import React, { useState, useContext } from "react";
import societyContext from "../contexts/SocietyContext";

function AddSociety() {
  const { addSociety } = useContext(societyContext);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    tagline: "",
    imgURL: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addSociety(formData.name, formData.category, formData.tagline, formData.imgURL);
    setFormData({ name: "", category: "", tagline: "", imgURL: "" }); // optional reset
  };

  return (
    <div className="p-4 p-md-5">
      <h4 className="mb-1 fw-semibold text-navy">Add New Society</h4>
      <p className="text-muted mb-4" style={{ fontSize: "0.875rem" }}>
        Enter society details below
      </p>

      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8">
          <form onSubmit={handleSubmit} className="bg-white rounded-3 shadow-sm p-4 p-md-5">
            <div className="mb-3">
              <label className="form-label small fw-medium text-dark">Society Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control form-control-sm"
                placeholder="e.g. Photography Club"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-medium text-dark">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-control form-control-sm"
                placeholder="e.g. Arts, Tech, Sports"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-medium text-dark">Tagline</label>
              <input
                type="text"
                name="tagline"
                value={formData.tagline}
                onChange={handleChange}
                className="form-control form-control-sm"
                placeholder="Short & catchy"
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-medium text-dark">Image URL</label>
              <input
                type="url"
                name="imgURL"
                value={formData.imgURL}
                onChange={handleChange}
                className="form-control form-control-sm"
                placeholder="https://..."
              />
            </div>

            <button
              type="submit"
              className="btn btn-navy text-white w-100 py-2 fw-medium"
              style={{
                backgroundColor: "hsla(242, 48%, 20%, 1)",
                fontSize: "0.92rem",
                borderRadius: "6px",
              }}
            >
              Add Society
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        .form-control-sm {
          padding: 0.5rem 0.75rem;
          font-size: 0.92rem;
          border-radius: 6px;
          border: 1px solid #d0d4dc;
        }
        .form-control-sm:focus {
          border-color: hsla(242, 48%, 20%, 0.6);
          box-shadow: 0 0 0 3px rgba(59, 45, 105, 0.12);
        }
        .btn-navy:hover {
          background-color: hsla(242, 48%, 17%, 1);
        }
      `}</style>
    </div>
  );
}

export default AddSociety;