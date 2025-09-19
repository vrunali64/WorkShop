import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light" style={{ backgroundColor: "#aee0f4" }}>
        <div className="container-fluid">
          <a className="navbar-brand fs-3 fw-bold text-dark" href="#">
            Programming Hub
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link text-dark px-3 py-2" to="/" aria-current="page">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark px-3 py-2" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark px-3 py-2" to="/service">
                  Service
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark px-3 py-2" to="/contact">
                  Contact Us
                </Link>
              </li>
            </ul>
            <form className="d-flex align-items-center mt-3 mt-lg-0">
              <button
                className="btn btn-outline-primary me-3 px-4 py-2 rounded-pill"
                onClick={handleLogin}
                style={{ borderColor: "#080004ff", color: "#0c0106ff" }}
              >
                Login
              </button>
              <button
                className="btn px-4 py-2 rounded-pill text-white"
                onClick={handleRegister}
                style={{ backgroundColor: "#000000ff", borderColor: "#010000ff" }}
              >
                Register
              </button>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
