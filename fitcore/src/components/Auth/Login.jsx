// =============================================
// FitCore — Login Component
// =============================================

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../utils/firebaseConfig";

export default function Login({ onLoginSuccess, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLoginSuccess();
    } catch (err) {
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
          AI-POWERED FITNESS DASHBOARD
        </p>

        {/* Login Form */}
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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

          {/* Login Button */}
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
            onHover={(e) => {
              if (!loading) e.target.style.background = "rgba(168,255,120,0.9)";
            }}
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>

        {/* Switch to Signup */}
        <p
          style={{
            textAlign: "center",
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            marginTop: 24,
          }}
        >
          Don't have an account?{" "}
          <button
            onClick={onSwitchToSignup}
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
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}
