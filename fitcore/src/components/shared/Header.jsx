// =============================================
// FitCore — Header + Navigation
// =============================================

import { useApp } from "../../context/AppContext";
import { NAV_TABS } from "../../utils/constants";
import { formatTodayDate } from "../../utils/helpers";
import { signOut } from "firebase/auth";
import { auth } from "../../utils/firebaseConfig";

export default function Header({ onLogout, theme, onToggleTheme }) {
  const { state: { activeTab }, setTab } = useApp();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      if (onLogout) onLogout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header
      style={{
        borderBottom: "1px solid var(--border-2)",
        padding: "20px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
        position: "sticky",
        top: 0,
        background: "color-mix(in srgb, var(--color-bg) 90%, transparent)",
        backdropFilter: "blur(12px)",
        zIndex: 100,
      }}
    >
      {/* Brand */}
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: 22,
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            background: "linear-gradient(135deg, #a8ff78, #78ffd6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          FitCore
        </h1>
        <p
          style={{
            margin: "2px 0 0",
            fontSize: 11,
            color: "var(--text-300)",
            letterSpacing: 2,
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {formatTodayDate()}
        </p>
      </div>

      {/* Navigation */}
      <nav style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {NAV_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              style={{
                padding: "6px 16px",
                borderRadius: 20,
                border: "1px solid",
                fontSize: 11,
                letterSpacing: 1,
                cursor: "pointer",
                fontFamily: "'DM Mono', monospace",
                textTransform: "uppercase",
                transition: "all 0.2s",
                borderColor: active ? "#a8ff78" : "var(--border-3)",
                background: active ? "rgba(168,255,120,0.12)" : "transparent",
                color: active ? "#a8ff78" : "var(--text-400)",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ marginRight: 4 }}>{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </nav>

      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <button
          onClick={onToggleTheme}
          style={{
            padding: "6px 14px",
            borderRadius: 20,
            border: "1px solid var(--border-3)",
            background: "var(--surface-3)",
            color: "var(--text-700)",
            fontSize: 11,
            letterSpacing: 1,
            cursor: "pointer",
            fontFamily: "'DM Mono', monospace",
            textTransform: "uppercase",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
          }}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>

        <button
          onClick={handleLogout}
          style={{
            padding: "6px 16px",
            borderRadius: 20,
            border: "1px solid rgba(255,120,120,0.3)",
            background: "rgba(255,120,120,0.08)",
            color: "#ff7878",
            fontSize: 11,
            letterSpacing: 1,
            cursor: "pointer",
            fontFamily: "'DM Mono', monospace",
            textTransform: "uppercase",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = "#ff7878";
            e.target.style.background = "rgba(255,120,120,0.12)";
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = "rgba(255,120,120,0.3)";
            e.target.style.background = "rgba(255,120,120,0.08)";
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
