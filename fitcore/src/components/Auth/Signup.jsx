// =============================================
// FitCore — Signup Component
// =============================================

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../utils/firebaseConfig";

export default function Signup({ onSignupSuccess, onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    console.log("=== SIGNUP ATTEMPT ===");
    console.log("Email:", email);
    console.log("Password length:", password.length);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      console.error("❌ Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      console.error("❌ Password too short");
      return;
    }

    setLoading(true);

    try {
      console.log("📝 Creating user with email:", email);
      const result = await createUserWithEmailAndPassword(auth, email, password);
      console.log("✅ Signup successful:", result.user);
      onSignupSuccess();
    } catch (err) {
      console.error("❌ Signup error:", err);
      console.error("Error code:", err.code);
      console.error("Error message:", err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        background: "linear-gradient(135deg, rgba(168,255,120,0.08), rgba(120,255,214,0.08))",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          padding: "40px",
          borderRadius: "var(--radius-xl)",
          border: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(10,10,15,0.8)",
          backdropFilter: "blur(20px)",
          animation: "fadeIn 0.5s ease",
        }}
      >
        {/* Header */}
        <h1
          style={{
            textAlign: "center",
            fontSize: 28,
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            background: "linear-gradient(135deg, #a8ff78, #78ffd6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 8,
          }}
        >
          FitCore
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "rgba(255,255,255,0.5)",
            fontSize: 12,
            marginBottom: 32,
            letterSpacing: 1,
          }}
        >
          CREATE YOUR ACCOUNT
        </p>

        {/* Signup Form */}
        <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Email Input */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 600,
                marginBottom: 8,
                color: "rgba(255,255,255,0.6)",
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your@email.com"
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.03)",
                color: "var(--color-text)",
                fontSize: 14,
                fontFamily: "'DM Mono', monospace",
                transition: "all 0.2s",
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(168,255,120,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Password Input */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 600,
                marginBottom: 8,
                color: "rgba(255,255,255,0.6)",
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.03)",
                color: "var(--color-text)",
                fontSize: 14,
                fontFamily: "'DM Mono', monospace",
                transition: "all 0.2s",
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(168,255,120,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Confirm Password Input */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 11,
                fontWeight: 600,
                marginBottom: 8,
                color: "rgba(255,255,255,0.6)",
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="••••••••"
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.03)",
                color: "var(--color-text)",
                fontSize: 14,
                fontFamily: "'DM Mono', monospace",
                transition: "all 0.2s",
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(168,255,120,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div
              style={{
                padding: 12,
                borderRadius: "var(--radius-md)",
                background: "rgba(255,120,120,0.1)",
                border: "1px solid rgba(255,120,120,0.3)",
                color: "#ff7878",
                fontSize: 12,
              }}
            >
              {error}
            </div>
          )}

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px 20px",
              borderRadius: "var(--radius-md)",
              border: "1px solid #a8ff78",
              background: "#a8ff78",
              color: "#0a0a0f",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              opacity: loading ? 0.6 : 1,
              textTransform: "uppercase",
            }}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        {/* Switch to Login */}
        <p
          style={{
            textAlign: "center",
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            marginTop: 24,
          }}
        >
          Already have an account?{" "}
          <button
            onClick={onSwitchToLogin}
            style={{
              background: "none",
              border: "none",
              color: "#a8ff78",
              cursor: "pointer",
              fontWeight: 700,
              textDecoration: "underline",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
