// =============================================
// FitCore — App Root
// =============================================

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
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

function AppContent() {
  const { state: { activeTab, isAuthenticated }, setUser, logout } = useApp();
  const [authLoading, setAuthLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);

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

  // Show loading while checking auth
  if (authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        <div style={{ animation: "spin 1s linear infinite" }}>⚙️</div>
      </div>
    );
  }

  // Show auth screens if not logged in
  if (!isAuthenticated) {
    return showSignup ? (
      <Signup
        onSignupSuccess={() => setShowSignup(false)}
        onSwitchToLogin={() => setShowSignup(false)}
      />
    ) : (
      <Login
        onLoginSuccess={() => setShowSignup(false)}
        onSwitchToSignup={() => setShowSignup(true)}
      />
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
      <Header onLogout={logout} />
      <main
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "28px 16px 60px",
        }}
      >
        {renderTab()}
      </main>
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
