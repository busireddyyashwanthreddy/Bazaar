import React from "react";
import "../App.css";

const Login = () => {
  return (
    <div className="login-page d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div
        className="login-card card shadow p-4 border-0"
        style={{ maxWidth: 370, width: "100%" }}
      >
        <h2 className="mb-4 text-center fw-bold" style={{ color: "#6f42c1" }}>
          Login to Bazaar
        </h2>
        <form>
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
              placeholder="Enter your password"
              required
            />
          </div>
          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="rememberMe"
            />
            <label className="form-check-label" htmlFor="rememberMe">
              Remember me
            </label>
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill fw-semibold"
          >
            Login
          </button>
        </form>
        <div className="mt-3 text-center">
          <a
            href="#"
            className="text-decoration-none"
            style={{ color: "#6f42c1" }}
          >
            Forgot password?
          </a>
        </div>
        <div className="mt-2 text-center">
          <span>Don't have an account? </span>
          <a
            href="#"
            className="text-decoration-none"
            style={{ color: "#6f42c1" }}
          >
            Register
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
