// =============================================
// FitCore — Workout Recommender Component
// =============================================

import { useState } from "react";
import geminiService from "../../utils/geminiService";

export default function WorkoutRecommender() {
  const [goals, setGoals] = useState("");
  const [fitnessLevel, setFitnessLevel] = useState("intermediate");
  const [timeAvailable, setTimeAvailable] = useState("30");
  const [workout, setWorkout] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateWorkout = async () => {
    if (!goals.trim()) {
      setError("Please enter your fitness goals");
      return;
    }

    setLoading(true);
    setError("");
    setWorkout("");

    try {
      const result = await geminiService.recommendWorkout(goals, fitnessLevel, timeAvailable);
      setWorkout(result);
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
            color: "#ff7878",
            letterSpacing: 1,
          }}
        >
          🏋️ WORKOUT PREFERENCES
        </h3>

        {/* Goals */}
        <div style={{ marginBottom: 20 }}>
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
            Fitness Goals
          </label>
          <textarea
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            placeholder="e.g., Build muscle, lose weight, improve cardio, increase flexibility..."
            style={{
              width: "100%",
              minHeight: 80,
              padding: 12,
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              color: "var(--color-text)",
              fontSize: 12,
              fontFamily: "'DM Mono', monospace",
              resize: "vertical",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(168,255,120,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
        </div>

        {/* Fitness Level */}
        <div style={{ marginBottom: 20 }}>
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
            Fitness Level
          </label>
          <select
            value={fitnessLevel}
            onChange={(e) => setFitnessLevel(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              color: "var(--color-text)",
              fontSize: 12,
              fontFamily: "'DM Mono', monospace",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Time Available */}
        <div style={{ marginBottom: 20 }}>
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
            Time Available (minutes)
          </label>
          <input
            type="number"
            value={timeAvailable}
            onChange={(e) => setTimeAvailable(e.target.value)}
            min="10"
            max="120"
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "var(--radius-md)",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              color: "var(--color-text)",
              fontSize: 12,
              fontFamily: "'DM Mono', monospace",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(168,255,120,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
        </div>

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
          onClick={handleGenerateWorkout}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px 20px",
            borderRadius: "var(--radius-md)",
            border: "1px solid #ff7878",
            background: "#ff7878",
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
          {loading ? "Building Workout..." : "Generate Workout Plan"}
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
            color: "#78b8ff",
            letterSpacing: 1,
          }}
        >
          💪 YOUR WORKOUT
        </h3>

        {workout ? (
          <div
            style={{
              fontSize: 12,
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            {workout}
          </div>
        ) : (
          <p
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              fontStyle: "italic",
            }}
          >
            {loading ? "Creating your personalized workout..." : "Your workout plan will appear here"}
          </p>
        )}
      </div>
    </div>
  );
}
