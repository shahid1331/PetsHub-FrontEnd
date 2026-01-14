import React, { useState } from "react";
import axios from "axios";
import "./LogIn.css";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { toast } from "react-toastify";

function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // ✅ Redirect if already logged in (ROLE AWARE)
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    if (user.is_staff) {
      return <Navigate to="/admin/dashboard" replace />;
    } else {
      return <Navigate to="/" replace />;
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/login/",
        {
          email,
          password,
        }
      );

      // ✅ Store JWT tokens & user info
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("Login successful!");

      // ✅ ROLE-BASED REDIRECT (ADMIN vs USER)
      if (res.data.user.is_staff) {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }

    } catch (error) {
      if (error.response && error.response.data) {
        toast.error("Invalid email or password");
      } else {
        toast.error("Server error");
      }
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="forgot-pass">
          <a href="#">Forgot Password?</a>
        </div>

        <button type="submit">Login</button>

        <p className="register-link">
          New user? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}

export default LogIn;