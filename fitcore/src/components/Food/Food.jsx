// =============================================
// FitCore — Food Tab
// =============================================

import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useFoodSearch } from "../../hooks/useFoodSearch";
import { useFoodTotals } from "../../hooks/useFoodTotals";
import { QUICK_SERVINGS } from "../../utils/constants";
import { scaleNutrient } from "../../utils/helpers";

export default function Food() {
  const { state: { foodLog }, addFood, removeFood } = useApp();
  const { totals } = useFoodTotals();
  const { query, setQuery, result, loading, error, search, clear } = useFoodSearch();
  const [serving, setServing] = useState(100);

  const handleKeyDown = (e) => e.key === "Enter" && search();

  const handleAdd = () => {
    if (!result) return;
    addFood({
      name:     result.name,
      serving,
      calories: Math.round(scaleNutrient(result.calories, serving, 0)),
      protein:  scaleNutrient(result.protein, serving),
      carbs:    scaleNutrient(result.carbs,   serving),
      fat:      scaleNutrient(result.fat,     serving),
      fiber:    scaleNutrient(result.fiber    || 0, serving),
      sugar:    scaleNutrient(result.sugar    || 0, serving),
      sodium:   scaleNutrient(result.sodium   || 0, serving),
      source:   result.source || "",
    });
    clear();
    setServing(100);
  };

  return (
    <div className="animate-fadeIn">
      <h2 style={{ margin: "0 0 20px", fontFamily: "'Syne', sans-serif", color: "white", fontSize: 18 }}>
        Food Nutrition Search
      </h2>

      {/* ── Search Box ────────────────────────────── */}
      <div
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(168,255,120,0.2)",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. 'grilled chicken breast', 'brown rice', 'banana'"
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10,
              padding: "12px 16px",
              color: "white",
              fontSize: 14,
              fontFamily: "'DM Mono', monospace",
              outline: "none",
            }}
          />
          <button
            onClick={search}
            disabled={loading}
            style={{
              padding: "12px 24px",
              background: loading ? "rgba(168,255,120,0.1)" : "linear-gradient(135deg, #a8ff78, #78ffd6)",
              border: "none",
              borderRadius: 10,
              color: "#0a0a0f",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "'DM Mono', monospace",
              fontSize: 13,
              minWidth: 100,
              letterSpacing: 1,
            }}
          >
            {loading ? "..." : "SEARCH"}
          </button>
        </div>
        <p style={{ margin: 0, fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: 1, fontFamily: "'DM Mono', monospace" }}>
          🔍 AI-powered — fetches real nutrition data from the web
        </p>
      </div>

      {/* ── Loading State ─────────────────────────── */}
      {loading && (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <div className="animate-spin" style={{ fontSize: 36, display: "inline-block", marginBottom: 12 }}>🔍</div>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>
            Searching nutrition databases…
          </p>
        </div>
      )}

      {/* ── Error ─────────────────────────────────── */}
      {error && (
        <div
          style={{
            background: "rgba(255,120,120,0.08)",
            border: "1px solid rgba(255,120,120,0.2)",
            borderRadius: 12,
            padding: 16,
            color: "#ff7878",
            fontSize: 13,
            fontFamily: "'DM Mono', monospace",
            marginBottom: 16,
          }}
        >
          ⚠️ {error}
        </div>
      )}

      {/* ── Search Result ─────────────────────────── */}
      {result && (
        <div
          className="animate-fadeIn"
          style={{
            background: "rgba(168,255,120,0.05)",
            border: "1px solid rgba(168,255,120,0.2)",
            borderRadius: 16,
            padding: 24,
            marginBottom: 16,
          }}
        >
          {/* Name + calories */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <h3 style={{ margin: "0 0 4px", color: "white", fontFamily: "'Syne', sans-serif", fontSize: 20 }}>
                {result.name}
              </h3>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono', monospace" }}>
                {result.description}
              </p>
              {result.source && (
                <p style={{ margin: "4px 0 0", fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'DM Mono', monospace" }}>
                  Source: {result.source}
                </p>
              )}
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 32, fontFamily: "'Syne', sans-serif", color: "#a8ff78", fontWeight: 800 }}>
                {Math.round(scaleNutrient(result.calories, serving, 0))}
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>kcal</div>
            </div>
          </div>

          {/* Macro grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 20 }}>
            {[
              { label: "Protein", key: "protein", color: "#a8ff78" },
              { label: "Carbs",   key: "carbs",   color: "#78ffd6" },
              { label: "Fat",     key: "fat",     color: "#ffd678" },
            ].map((m) => (
              <div
                key={m.key}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  borderRadius: 10,
                  padding: "12px 16px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 22, fontFamily: "'Syne', sans-serif", color: m.color, fontWeight: 700 }}>
                  {scaleNutrient(result[m.key], serving)}g
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Extra nutrients */}
          {(result.fiber || result.sugar || result.sodium) ? (
            <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
              {result.fiber  ? <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>Fiber: {scaleNutrient(result.fiber, serving)}g</span>  : null}
              {result.sugar  ? <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>Sugar: {scaleNutrient(result.sugar, serving)}g</span>  : null}
              {result.sodium ? <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>Sodium: {scaleNutrient(result.sodium, serving)}mg</span> : null}
            </div>
          ) : null}

          {/* Serving size */}
          <div style={{ marginBottom: 20 }}>
            <label className="label" style={{ display: "block", marginBottom: 8 }}>SERVING SIZE (grams)</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <input
                type="number"
                value={serving}
                onChange={(e) => setServing(Math.max(1, Number(e.target.value)))}
                min="1" max="1000"
                style={{
                  width: 80,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 8,
                  padding: "8px 12px",
                  color: "white",
                  fontSize: 16,
                  fontFamily: "'DM Mono', monospace",
                  outline: "none",
                }}
              />
              {QUICK_SERVINGS.map((s) => (
                <button
                  key={s}
                  onClick={() => setServing(s)}
                  style={{
                    padding: "8px 12px",
                    border: "1px solid",
                    borderRadius: 8,
                    fontSize: 12,
                    cursor: "pointer",
                    fontFamily: "'DM Mono', monospace",
                    transition: "all 0.2s",
                    borderColor: serving === s ? "#a8ff78" : "rgba(255,255,255,0.1)",
                    background:  serving === s ? "rgba(168,255,120,0.12)" : "transparent",
                    color:       serving === s ? "#a8ff78" : "rgba(255,255,255,0.4)",
                  }}
                >
                  {s}g
                </button>
              ))}
            </div>
          </div>

          {/* Add button */}
          <button
            onClick={handleAdd}
            style={{
              width: "100%",
              padding: 14,
              background: "linear-gradient(135deg, #a8ff78, #78ffd6)",
              border: "none",
              borderRadius: 12,
              color: "#0a0a0f",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Syne', sans-serif",
              letterSpacing: 1,
            }}
          >
            + ADD TO FOOD LOG
          </button>
        </div>
      )}

      {/* ── Food Log Table ────────────────────────── */}
      {foodLog.length > 0 && (
        <div
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 16,
            padding: 20,
            overflowX: "auto",
          }}
        >
          <h3 className="label" style={{ marginBottom: 16 }}>TODAY'S LOG</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>
            <thead>
              <tr>
                {["Food", "Serving", "Calories", "Protein", "Carbs", "Fat", ""].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "8px 12px",
                      textAlign: "left",
                      fontSize: 10,
                      color: "rgba(255,255,255,0.3)",
                      letterSpacing: 2,
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {foodLog.map((item) => (
                <tr key={item.id}>
                  <td style={{ padding: "10px 12px", color: "white" }}>{item.name}</td>
                  <td style={{ padding: "10px 12px", color: "rgba(255,255,255,0.4)" }}>{item.serving}g</td>
                  <td style={{ padding: "10px 12px", color: "#a8ff78", fontWeight: 600 }}>{item.calories}</td>
                  <td style={{ padding: "10px 12px", color: "rgba(255,255,255,0.6)" }}>{item.protein}g</td>
                  <td style={{ padding: "10px 12px", color: "rgba(255,255,255,0.6)" }}>{item.carbs}g</td>
                  <td style={{ padding: "10px 12px", color: "rgba(255,255,255,0.6)" }}>{item.fat}g</td>
                  <td style={{ padding: "10px 12px" }}>
                    <button
                      onClick={() => removeFood(item.id)}
                      style={{ background: "none", border: "none", color: "rgba(255,100,100,0.5)", cursor: "pointer", fontSize: 18 }}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
              {/* Totals row */}
              <tr style={{ borderTop: "1px solid rgba(168,255,120,0.2)" }}>
                <td colSpan={2} style={{ padding: "10px 12px", color: "rgba(255,255,255,0.5)", fontSize: 10, letterSpacing: 1 }}>
                  TOTAL
                </td>
                <td style={{ padding: "10px 12px", color: "#a8ff78", fontWeight: 700 }}>{Math.round(totals.calories)}</td>
                <td style={{ padding: "10px 12px", color: "#a8ff78", fontWeight: 600 }}>{totals.protein}g</td>
                <td style={{ padding: "10px 12px", color: "#78ffd6", fontWeight: 600 }}>{totals.carbs}g</td>
                <td style={{ padding: "10px 12px", color: "#ffd678", fontWeight: 600 }}>{totals.fat}g</td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
