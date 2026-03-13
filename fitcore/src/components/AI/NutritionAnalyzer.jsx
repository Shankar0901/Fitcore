// =============================================
// FitCore — Nutrition Analyzer Component
// =============================================

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import geminiService from "../../utils/geminiService";

export default function NutritionAnalyzer() {
  const { state: { foodLog } } = useApp();
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!foodLog || foodLog.length === 0) {
      setError("No food items logged. Please log some food first!");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis("");

    try {
      const result = await geminiService.analyzeNutrition(foodLog);
      setAnalysis(result);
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
      {/* Food Log Summary */}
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
            color: "#ffd678",
            letterSpacing: 1,
          }}
        >
          📋 TODAY'S FOOD LOG
        </h3>

        <div style={{ maxHeight: 300, overflowY: "auto", marginBottom: 20 }}>
          {foodLog && foodLog.length > 0 ? (
            foodLog.map((food, idx) => (
              <div
                key={idx}
                style={{
                  padding: 12,
                  marginBottom: 8,
                  borderRadius: "var(--radius-md)",
                  background: "rgba(168,255,120,0.08)",
                  border: "1px solid rgba(168,255,120,0.2)",
                  fontSize: 11,
                }}
              >
                <p style={{ fontWeight: 700, marginBottom: 4, color: "#a8ff78" }}>
                  {food.name}
                </p>
                <p style={{ color: "rgba(255,255,255,0.6)", margin: 0 }}>
                  P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g
                </p>
              </div>
            ))
          ) : (
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.4)",
                fontStyle: "italic",
              }}
            >
              No food logged yet. Add food items to see analysis.
            </p>
          )}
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
          onClick={handleAnalyze}
          disabled={loading || !foodLog || foodLog.length === 0}
          style={{
            width: "100%",
            padding: "12px 20px",
            borderRadius: "var(--radius-md)",
            border: "1px solid #ffd678",
            background: "#ffd678",
            color: "#0a0a0f",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 1,
            cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s",
            opacity: loading || !foodLog || foodLog.length === 0 ? 0.6 : 1,
            textTransform: "uppercase",
          }}
        >
          {loading ? "Analyzing..." : "Get AI Analysis"}
        </button>
      </div>

      {/* Analysis Results */}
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
          🔍 AI ANALYSIS
        </h3>

        {analysis ? (
          <div
            style={{
              fontSize: 12,
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            {analysis}
          </div>
        ) : (
          <p
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.4)",
              fontStyle: "italic",
            }}
          >
            {loading ? "Analyzing your nutrition..." : "Click 'Get AI Analysis' to receive personalized insights"}
          </p>
        )}
      </div>
    </div>
  );
}
