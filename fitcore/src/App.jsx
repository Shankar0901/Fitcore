// =============================================
// FitCore — App Root
// =============================================

import { useEffect, useRef, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./utils/firebaseConfig";
import { AppProvider, useApp } from "./context/AppContext";
import Header from "./components/shared/Header";
import Dashboard from "./components/Dashboard/Dashboard";
import Food from "./components/Food/Food";
import Habits from "./components/Habits/Habits";
import MealPlanner from "./components/AI/MealPlanner";
import NutritionAnalyzer from "./components/AI/NutritionAnalyzer";
import WorkoutRecommender from "./components/AI/WorkoutRecommender";
import HealthChat from "./components/AI/HealthChat";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";
import "./styles/global.css";

const SESSION_MS = 5 * 60 * 1000;
const WARNING_MS = 60 * 1000;
const THEME_KEY = "fitcore-theme";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) return "light";
  return "dark";
};

function AppContent() {
  const { state: { activeTab, isAuthenticated }, setUser, logout } = useApp();
  const [authLoading, setAuthLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const [sessionWarning, setSessionWarning] = useState(false);
  const [warningSeconds, setWarningSeconds] = useState(0);
  const timersRef = useRef({ warn: null, logout: null, tick: null });
  const logoutAtRef = useRef(0);

  // Monitor auth state
  useEffect(() => {
    console.log("=== SETTING UP AUTH LISTENER ===");
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("✅ User signed in:", user.email);
        setUser(user);
      } else {
        console.log("❌ No user signed in");
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, [setUser]);

  // Apply theme and persist preference
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Auto logout session timer with warning
  useEffect(() => {
    if (timersRef.current.warn) clearTimeout(timersRef.current.warn);
    if (timersRef.current.logout) clearTimeout(timersRef.current.logout);
    if (timersRef.current.tick) clearInterval(timersRef.current.tick);
    setSessionWarning(false);
    setWarningSeconds(0);

    if (!isAuthenticated) return undefined;

    logoutAtRef.current = Date.now() + SESSION_MS;
    const warningDelay = Math.max(0, SESSION_MS - WARNING_MS);

    const updateCountdown = () => {
      const secondsLeft = Math.max(0, Math.ceil((logoutAtRef.current - Date.now()) / 1000));
      setWarningSeconds(secondsLeft);
      if (secondsLeft <= 0 && timersRef.current.tick) {
        clearInterval(timersRef.current.tick);
        timersRef.current.tick = null;
      }
    };

    const handleAutoLogout = async () => {
      try {
        await signOut(auth);
      } catch (err) {
        console.error("Auto logout error:", err);
      } finally {
        logout();
      }
    };

    timersRef.current.warn = setTimeout(() => {
      setSessionWarning(true);
      updateCountdown();
      timersRef.current.tick = setInterval(updateCountdown, 1000);
    }, warningDelay);

    timersRef.current.logout = setTimeout(handleAutoLogout, SESSION_MS);

    return () => {
      if (timersRef.current.warn) clearTimeout(timersRef.current.warn);
      if (timersRef.current.logout) clearTimeout(timersRef.current.logout);
      if (timersRef.current.tick) clearInterval(timersRef.current.tick);
    };
  }, [isAuthenticated, logout]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  // Show loading while checking auth
  if (authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-500)",
        }}
      >
        <div style={{ animation: "spin 1s linear infinite" }}>⚙️</div>
      </div>
    );
  }

  // Show auth screens if not logged in
  if (!isAuthenticated) {
    return (
      <>
        <div
          style={{
            position: "fixed",
            top: 16,
            right: 16,
            zIndex: 200,
          }}
        >
          <button
            onClick={toggleTheme}
            style={{
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid var(--border-3)",
              background: "var(--surface-3)",
              color: "var(--text-700)",
              fontSize: 11,
              letterSpacing: 1,
              cursor: "pointer",
              fontFamily: "'DM Mono', monospace",
              textTransform: "uppercase",
            }}
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {showSignup ? (
          <Signup
            onSignupSuccess={() => setShowSignup(false)}
            onSwitchToLogin={() => setShowSignup(false)}
          />
        ) : (
          <Login
            onLoginSuccess={() => setShowSignup(false)}
            onSwitchToSignup={() => setShowSignup(true)}
          />
        )}
      </>
    );
  }

  // Render tab content
  const renderTab = () => {
    switch (activeTab) {
      case "dashboard": return <Dashboard />;
      case "food":      return <Food />;
      case "habits":    return <Habits />;
      case "meals":     return <MealPlanner />;
      case "nutrition": return <NutritionAnalyzer />;
      case "workout":   return <WorkoutRecommender />;
      case "chat":      return <HealthChat />;
      default:          return <Dashboard />;
    }
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Header onLogout={logout} theme={theme} onToggleTheme={toggleTheme} />
      <main
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "28px 16px 60px",
        }}
      >
        {renderTab()}
      </main>

      {sessionWarning && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 300,
          }}
        >
          <div
            style={{
              width: "min(420px, 90vw)",
              padding: 24,
              borderRadius: 16,
              background: "var(--color-bg)",
              border: "1px solid var(--border-2)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                marginBottom: 8,
              }}
            >
              Session Ending Soon
            </div>
            <div
              style={{
                color: "var(--text-500)",
                fontSize: 13,
                marginBottom: 16,
                fontFamily: "'DM Mono', monospace",
              }}
            >
              You will be logged out in {warningSeconds}s.
            </div>
            <button
              onClick={async () => {
                try {
                  await signOut(auth);
                } catch (err) {
                  console.error("Manual logout error:", err);
                } finally {
                  logout();
                }
              }}
              style={{
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid var(--border-3)",
                background: "var(--surface-3)",
                color: "var(--text-700)",
                fontSize: 11,
                letterSpacing: 1,
                cursor: "pointer",
                fontFamily: "'DM Mono', monospace",
                textTransform: "uppercase",
              }}
            >
              Logout Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
