// =============================================
// FitCore — Dashboard Tab
// =============================================

import { useApp } from "../../context/AppContext";
import { useFoodTotals } from "../../hooks/useFoodTotals";
import { DAILY_GOALS, MACRO_CONFIG } from "../../utils/constants";
import { calorieColor } from "../../utils/helpers";
import MacroRing from "../shared/MacroRing";
import ProgressBar from "../shared/ProgressBar";

export default function Dashboard() {
  const { state: { foodLog, habits }, setTab, removeFood } = useApp();
  const { totals, caloriesLeft } = useFoodTotals();

  return (
    <div className="animate-fadeIn">

      {/* ── Calorie Hero Card ─────────────────────── */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(168,255,120,0.08) 0%, rgba(120,255,214,0.05) 100%)",
          border: "1px solid rgba(168,255,120,0.15)",
          borderRadius: 20,
          padding: "28px 24px",
          marginBottom: 16,
          textAlign: "center",
        }}
      >
        <p className="label" style={{ marginBottom: 6 }}>CALORIES REMAINING</p>

        <div
          style={{
            fontSize: 72,
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            color: calorieColor(caloriesLeft),
            lineHeight: 1,
            marginBottom: 8,
            transition: "color 0.4s",
          }}
        >
          {caloriesLeft}
        </div>

        <p style={{ margin: 0, fontSize: 12, color: "var(--text-300)", fontFamily: "'DM Mono', monospace" }}>
          of {DAILY_GOALS.calories} kcal goal · consumed {Math.round(totals.calories)} kcal
        </p>

        <div style={{ marginTop: 20 }}>
          <ProgressBar
            value={totals.calories}
            max={DAILY_GOALS.calories}
            height={8}
            color={
              totals.calories > DAILY_GOALS.calories
                ? "linear-gradient(90deg, #ff7878, #ff4444)"
                : "linear-gradient(90deg, #a8ff78, #78ffd6)"
            }
          />
        </div>
      </div>

      {/* ── Macro Rings ───────────────────────────── */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
          marginBottom: 16,
        }}
      >
        {MACRO_CONFIG.map((m) => (
          <div
            key={m.key}
            style={{
              background: "var(--surface-3)",
              border: "1px solid var(--border-2)",
              borderRadius: 16,
              padding: "16px 8px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <MacroRing
              value={totals[m.key]}
              goal={m.goal}
              color={m.color}
              label={m.label}
              unit={m.unit}
            />
            <div style={{ fontSize: 10, color: "var(--text-200)", fontFamily: "'DM Mono', monospace" }}>
              goal: {m.goal}{m.unit}
            </div>
          </div>
        ))}

        {/* Water ring from habits */}
        <div
          style={{
            background: "var(--surface-3)",
            border: "1px solid var(--border-2)",
            borderRadius: 16,
            padding: "16px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <MacroRing
            value={habits.water}
            goal={DAILY_GOALS.water}
            color="#78b8ff"
            label="WATER"
            unit="gl"
          />
          <div style={{ fontSize: 10, color: "var(--text-200)", fontFamily: "'DM Mono', monospace" }}>
            goal: {DAILY_GOALS.water}gl
          </div>
        </div>
      </div>

      {/* ── Today's Food Log ──────────────────────── */}
      <div
        style={{
          background: "var(--surface-2)",
          border: "1px solid var(--border-2)",
          borderRadius: 16,
          padding: 20,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 className="label">TODAY'S FOOD LOG</h3>
          <button
            onClick={() => setTab("food")}
            style={{
              fontSize: 11,
              color: "#a8ff78",
              background: "none",
              border: "none",
              cursor: "pointer",
              letterSpacing: 1,
              fontFamily: "'DM Mono', monospace",
            }}
          >
            + ADD FOOD
          </button>
        </div>

        {foodLog.length === 0 ? (
          <p
            style={{
              color: "var(--text-200)",
              fontSize: 13,
              textAlign: "center",
              padding: "24px 0",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            No food logged yet — search and add items in the Food tab.
          </p>
        ) : (
          foodLog.map((item) => (
            <div
              key={item.id}
              className="animate-slideIn"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 0",
                borderBottom: "1px solid var(--border-1)",
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: "var(--color-text)", fontFamily: "'DM Mono', monospace" }}>{item.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-300)", fontFamily: "'DM Mono', monospace" }}>
                  {item.serving}g serving
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 13, color: "#a8ff78", fontFamily: "'DM Mono', monospace", fontWeight: 600 }}>
                  {item.calories} kcal
                </span>
                <span style={{ fontSize: 11, color: "var(--text-300)", fontFamily: "'DM Mono', monospace" }}>
                  P:{item.protein}g C:{item.carbs}g F:{item.fat}g
                </span>
                <button
                  onClick={() => removeFood(item.id)}
                  style={{ background: "none", border: "none", color: "rgba(255,100,100,0.5)", cursor: "pointer", fontSize: 18 }}
                >
                  ×
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div
        style={{
          marginTop: 18,
          textAlign: "center",
          fontSize: 11,
          letterSpacing: 1,
          color: "var(--text-300)",
          fontFamily: "'DM Mono', monospace",
        }}
      >
        Powered by Shankart
      </div>
    </div>
  );
}
