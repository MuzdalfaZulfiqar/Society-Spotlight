import React, { useState } from "react";
import {
  FiHome,
  FiUsers,
  FiCalendar,
  FiPlusCircle,
  FiEdit3,
  FiChevronDown,
  FiChevronRight,
} from "react-icons/fi";

import AddSociety from "./AddSociety";
import ManageSocieties from "./ManageSocieties";
import AddEvent from "./AddEvent";
import ManageEvents from "./ManageEvents";

const AdminDashboard = () => {
  const [activeView, setActiveView] = useState("dashboard");
  const [openSections, setOpenSections] = useState({
    societies: true,
    events: true,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const renderContent = () => {
    switch (activeView) {
      case "addSociety":
        return <AddSociety />;
      case "manageSocieties":
        return <ManageSocieties />;
      case "addEvent":
        return <AddEvent />;
      case "manageEvents":
        return <ManageEvents />;
      default:
        return (
          <div className="p-4 p-md-5">
            <h1 className="display-6 fw-bold text-navy mb-2">
              Welcome back, Admin
            </h1>
            <p className="text-muted mb-5" style={{ fontSize: '0.95rem' }}>
              Select a section to manage societies or events.
            </p>

        <div className="row g-4">
  <div className="col-md-6">
    <div className="card border-0 shadow-sm h-100 hover-lift bg-white">
      <div className="card-body text-center p-5 d-flex flex-column">
        <div className="icon-circle bg-navy bg-opacity-10 text-navy mb-4 mx-auto">
          <FiUsers size={42} />
        </div>
        <h5 className="card-title fw-semibold mb-2">Societies</h5>
        <p className="card-text text-muted small flex-grow-1">
          Create and manage student societies
        </p>

        {/* Wide button that adapts to content + looks premium */}
        <button
          onClick={() => setActiveView("addSociety")}
          className="btn btn-outline-navy mt-4 w-75 align-self-center py-2 fw-medium"
        >
          Go to Societies
        </button>
      </div>
    </div>
  </div>

  <div className="col-md-6">
    <div className="card border-0 shadow-sm h-100 hover-lift bg-white">
      <div className="card-body text-center p-5 d-flex flex-column">
        <div className="icon-circle bg-teal bg-opacity-10 text-teal mb-4 mx-auto">
          <FiCalendar size={42} />
        </div>
        <h5 className="card-title fw-semibold mb-2">Events</h5>
        <p className="card-text text-muted small flex-grow-1">
          Organize and schedule campus events
        </p>

        <button
          onClick={() => setActiveView("addEvent")}
          className="btn btn-outline-teal mt-4 w-75 align-self-center py-2 fw-medium"
        >
          Go to Events
        </button>
      </div>
    </div>
  </div>
</div>
          </div>
        );
    }
  };

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <style >{`
        :root {
          --navy: hsla(242, 48%, 20%, 1);
          --navy-light: hsl(242, 48%, 25%);
          --teal: #0d9488;
          --gray-100: #f9fafb;
          --gray-200: #e5e7eb;
          --gray-700: #374151;
        }

        body {
          background-color: var(--gray-100);
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          font-size: 0.925rem;
        }

        .admin-container {
          display: flex;
          min-height: 100vh;
          background-color: var(--gray-100);
        }

        .sidebar {
          width: 260px;
          background: linear-gradient(180deg, var(--navy) 0%, var(--navy-light) 100%);
          color: white;
          position: fixed;
          height: 100vh;
          overflow-y: auto;
          box-shadow: 3px 0 15px rgba(0,0,0,0.08);
          z-index: 1000;
          font-size: 0.9rem;
        }

        .sidebar-header {
          padding: 1.75rem 1.25rem;
          text-align: center;
          border-bottom: 1px solid rgba(255,255,255,0.12);
        }

        .sidebar-header h2 {
          font-size: 1.35rem;
          font-weight: 700;
          margin: 0;
          color: white;
        }

        .sidebar-header p {
          margin: 0.4rem 0 0;
          opacity: 0.85;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .menu-header {
          width: 100%;
          padding: 0.75rem 1.25rem;
          background: rgba(255,255,255,0.08);
          border: none;
          color: white;
          text-align: left;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.25s ease;
          font-size: 0.9rem;
        }

        .menu-header:hover {
          background: rgba(255,255,255,0.15);
        }

        .header-content {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .menu-btn {
          width: 100%;
          padding: 0.7rem 1.25rem;
          background: transparent;
          border: none;
          color: rgba(255,255,255,0.75);
          text-align: left;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.25s ease;
          font-size: 0.875rem;
        }

        .menu-btn:hover {
          background: rgba(255,255,255,0.1);
          color: white;
          padding-left: 1.75rem;
        }

        .menu-btn.active {
          background: rgba(255,255,255,0.18);
          color: white;
          border-left: 3px solid white;
          font-weight: 600;
        }

        .menu-btn.sub {
          padding-left: 3.5rem;
          font-size: 0.85rem;
        }

        .main-area {
          margin-left: 260px;
          flex: 1;
          padding: 1.5rem;
          background-color: var(--gray-100);
          min-height: 100vh;
        }

        .icon-circle {
          width: 85px;
          height: 85px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }

        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hover-lift:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.1) !important;
        }

        .btn-outline-navy {
          border-color: var(--navy);
          color: var(--navy);
          font-size: 0.85rem;
          padding: 0.35rem 1rem;
        }

        .btn-outline-navy:hover {
          background-color: var(--navy);
          color: white;
        }

        .btn-outline-teal {
          border-color: var(--teal);
          color: var(--teal);
          font-size: 0.85rem;
          padding: 0.35rem 1rem;
        }

        .btn-outline-teal:hover {
          background-color: var(--teal);
          color: white;
        }

        .text-navy { color: var(--navy); }
        .bg-navy { background-color: var(--navy) !important; }
        .text-teal { color: var(--teal); }
        .bg-teal { background-color: var(--teal) !important; }

        @media (max-width: 992px) {
          .sidebar {
            width: 70px;
          }
          .sidebar-header h2,
          .sidebar-header p,
          .menu-btn span,
          .menu-header span {
            display: none;
          }
          .header-content,
          .menu-btn {
            justify-content: center;
          }
          .menu-btn.sub {
            padding-left: 0;
          }
          .main-area {
            margin-left: 70px;
          }
        }
      `}</style>

      <div className="admin-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Society Spotlight</h2>
            <p>Admin Panel</p>
          </div>

          <nav className="mt-3">
            <button
              className={`menu-btn ${activeView === "dashboard" ? "active" : ""}`}
              onClick={() => setActiveView("dashboard")}
            >
              <FiHome size={19} />
              <span>Dashboard</span>
            </button>

            <button className="menu-header" onClick={() => toggleSection("societies")}>
              <div className="header-content">
                <FiUsers size={19} />
                <span>Societies</span>
              </div>
              {openSections.societies ? <FiChevronDown /> : <FiChevronRight />}
            </button>

            {openSections.societies && (
              <>
                <button
                  className={`menu-btn sub ${activeView === "addSociety" ? "active" : ""}`}
                  onClick={() => setActiveView("addSociety")}
                >
                  <FiPlusCircle size={17} />
                  <span>Add Society</span>
                </button>
                <button
                  className={`menu-btn sub ${activeView === "manageSocieties" ? "active" : ""}`}
                  onClick={() => setActiveView("manageSocieties")}
                >
                  <FiEdit3 size={17} />
                  <span>Manage</span>
                </button>
              </>
            )}

            <button className="menu-header" onClick={() => toggleSection("events")}>
              <div className="header-content">
                <FiCalendar size={19} />
                <span>Events</span>
              </div>
              {openSections.events ? <FiChevronDown /> : <FiChevronRight />}
            </button>

            {openSections.events && (
              <>
                <button
                  className={`menu-btn sub ${activeView === "addEvent" ? "active" : ""}`}
                  onClick={() => setActiveView("addEvent")}
                >
                  <FiPlusCircle size={17} />
                  <span>Create Event</span>
                </button>
                <button
                  className={`menu-btn sub ${activeView === "manageEvents" ? "active" : ""}`}
                  onClick={() => setActiveView("manageEvents")}
                >
                  <FiEdit3 size={17} />
                  <span>Manage</span>
                </button>
              </>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-area">
          {renderContent()}
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;