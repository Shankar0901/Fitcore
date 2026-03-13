// =============================================
// FitCore — Meal Planner Component
// =============================================

import { useState } from "react";
import geminiService from "../../utils/geminiService";

export default function MealPlanner() {
  const [preferences, setPreferences] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateMeals = async () => {
    if (!preferences.trim()) {
      setError("Please enter your dietary preferences");
      return;
    }

    setLoading(true);
    setError("");
    setSuggestions("");

    try {
      const result = await geminiService.mealPlanner(preferences);
      setSuggestions(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 24,
        "@media (max-width: 768px)": { gridTemplateColumns: "1fr" },
      }}
    >
      {/* Input Section */}
      <div
        style={{
          padding: 24,
          borderRadius: "var(--radius-lg)",
          border: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        <h3
          style={{
            fontSize: 16,
            fontWeight: 700,
            marginBottom: 16,
            color: "#a8ff78",
            letterSpacing: 1,
          }}
        >
          🍽️ MEAL PREFERENCES
        </h3>

        <textarea
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
          placeholder="e.g., High protein, vegetarian, no dairy, quick to prepare..."
          style={{
            width: "100%",
            minHeight: 120,
            padding: 12,
            borderRadius: "var(--radius-md)",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.03)",
            color: "var(--color-text)",
            fontSize: 12,
            fontFamily: "'DM Mono', monospace",
            resize: "vertical",
            outline: "none",
            marginBottom: 16,
          }}
          onFocus={(e) => (e.target.style.borderColor = "rgba(168,255,120,0.5)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
        />

        {error && (
          <div
            style={{
              padding: 12,
              borderRadius: "var(--radius-md)",
              background: "rgba(255,120,120,0.1)",
              border: "1px solid rgba(255,120,120,0.3)",
              color: "#ff7878",
              fontSize: 11,
              marginBottom: 16,
            }}
          >
            {error}
          </div>
        )}

        <button
          onClick={handleGenerateMeals}
          disabled={loading}
          style={{
            width: "100%",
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
          {loading ? "Generating Meal Plans..." : "Generate Meal Plans"}
        </button>
      </div>

      {/* Results Section */}
      <div
        style={{
          padding: 24,
          borderRadius: "var(--radius-lg)",
          border: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.02)",
          maxHeight: 600,
          overflowY: "auto",
        }}
      >
        <h3
          style={{
            fontSize: 16,
            fontWeight: 700,
            marginBottom: 16,
            color: "#78ffd6",
            letterSpacing: 1,
          }}
        >
          ✨ AI SUGGESTIONS
        </h3>

        {suggestions ? (
          <div
            style={{
              fontSize: 12,
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            {suggestions}
          </div>
        ) : (
          <p
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              fontStyle: "italic",
            }}
          >
            {loading ? "Generating meal suggestions..." : "Your meal suggestions will appear here"}
          </p>
        )}
      </div>
    </div>
  );
}
