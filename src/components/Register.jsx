import React from "react";
import "../App.css";

const Register = () => {
  return (
    <div className="login-page d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="login-card card shadow p-4 border-0"
        style={{ maxWidth: 400, width: "100%" }}
      >
        <h2 className="mb-4 text-center fw-bold" style={{ color: "#6f42c1" }}>
          Register for Bazaar
        </h2>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              Full Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Enter your full name"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Create a password"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label fw-semibold">
              Confirm Password
            </label>
            <input
              type="password"
              className="form-control"
              id="confirmPassword"
              placeholder="Confirm your password"
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill fw-semibold"
          >
            Register
          </button>
        </form>
        <div className="mt-3 text-center">
          <span>Already have an account? </span>
          <a
            href="#login"
            className="text-decoration-none"
            style={{ color: "#6f42c1" }}
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;
