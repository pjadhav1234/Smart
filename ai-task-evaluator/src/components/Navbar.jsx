import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function Navbar({ session }) {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2">
  <div className="container">
    <Link className="navbar-brand fw-bold text-primary" to="/dashboard">
      <i className="bi bi-lightning-charge-fill me-1"></i> AI Task Evaluator
    </Link>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="mainNavbar">
      <ul className="navbar-nav me-auto">
        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/dashboard">
            <i className="bi bi-grid me-1"></i> Dashboard
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/reports">
            <i className="bi bi-card-checklist me-1"></i> Reports
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link fw-semibold" to="/payments">
            <i className="bi bi-credit-card me-1"></i> Payments
          </Link>
        </li>
      </ul>

      {session && (
        <div className="d-flex align-items-center gap-2">
          <small className="text-muted d-none d-md-block">
            {session.user?.email}
          </small>
          <button className="btn btn-danger btn-sm" onClick={logout}>
            <i className="bi bi-box-arrow-right me-1"></i> Logout
          </button>
        </div>
      )}
    </div>
  </div>
</nav>

  );
}
