
import { useState } from "react";
import axios from "axios";
import { Heart, Mail, Lock, User, Stethoscope, ArrowRight } from "lucide-react";
import "./Auth.css";

const API_URL = "https://unfazed-backend-x0ac.onrender.com";

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    specialization: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint =
        mode === "login" ? "/api/auth/login" : "/api/auth/register";

      const response = await axios.post(`${API_URL}${endpoint}`, form);

      if (response.data.success && response.data.token) {
        onLogin(response.data);
      } else {
        setError(response.data.message || "Authentication failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.errors?.[0]?.msg ||
          "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo"><Heart size={25} /></div>
          <h1>UNFAZED<span>.</span></h1>
          <p>THERAPIST SPACE</p>
        </div>

        <h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>

        <p className="auth-subtitle">
          {mode === "login"
            ? "Sign in to manage your practice."
            : "Start managing your practice with UNFAZED."}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <label>Full name</label>
              <div className="auth-input">
                <User size={18} />
                <input
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <label>Specialization</label>
              <div className="auth-input">
                <Stethoscope size={18} />
                <input
                  name="specialization"
                  placeholder="e.g. Clinical Psychology"
                  value={form.specialization}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <label>Email address</label>
          <div className="auth-input">
            <Mail size={18} />
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>
          <div className="auth-input">
            <Lock size={18} />
            <input
              name="password"
              type="password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={handleChange}
              minLength={mode === "register" ? 8 : 1}
              required
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : "Create account"}
            {!loading && <ArrowRight size={17} />}
          </button>
        </form>

        <div className="auth-switch">
          {mode === "login" ? "New to UNFAZED?" : "Already have an account?"}
          <button
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </button>
        </div>

        <p className="auth-footer">
          © 2026 UNFAZED. Made for mindful practices.
        </p>
      </div>
    </div>
  );
}
