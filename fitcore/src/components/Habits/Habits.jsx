// =============================================
// FitCore — Habits Tab
// =============================================

import { useApp } from "../../context/AppContext";
import { HABITS_CONFIG } from "../../utils/constants";
import { clamp, habitScore } from "../../utils/helpers";
import ProgressBar from "../shared/ProgressBar";

function HabitCard({ habit }) {
  const { state: { habits }, updateHabit } = useApp();
  const value = habits[habit.id];
  const scoreColor = (v, max) => {
    const p = v / max;
    if (p >= 0.8) return "#a8ff78";
    if (p >= 0.5) return "#ffd678";
    return "#ff7878";
  };

  const inc = () => updateHabit(habit.id, clamp(value + habit.step, 0, habit.max));
  const dec = () => updateHabit(habit.id, clamp(value - habit.step, 0, habit.max));

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 16,
        padding: 20,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", fontFamily: "'DM Mono', monospace" }}>
          {habit.icon} {habit.label}
        </span>
        <span style={{ fontSize: 14, color: scoreColor(value, habit.max), fontFamily: "'DM Mono', monospace", fontWeight: 700 }}>
          {value} {habit.unit}
        </span>
      </div>

      <ProgressBar
        value={value}
        max={habit.max}
        color={`linear-gradient(90deg, ${scoreColor(value, habit.max)}, #78ffd6)`}
        height={6}
      />

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button
          onClick={dec}
          style={{
            flex: 1,
            padding: "8px 0",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            color: "white",
            cursor: "pointer",
            fontSize: 18,
            fontFamily: "monospace",
          }}
        >
          −
        </button>
        <button
          onClick={inc}
          style={{
            flex: 1,
            padding: "8px 0",
            background: "rgba(168,255,120,0.12)",
            border: "1px solid rgba(168,255,120,0.3)",
            borderRadius: 8,
            color: "#a8ff78",
            cursor: "pointer",
            fontSize: 18,
            fontFamily: "monospace",
          }}
        >
          +
        </button>
      </div>

      <div style={{ marginTop: 8, fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'DM Mono', monospace", textAlign: "right" }}>
        max: {habit.max} {habit.unit}
      </div>
    </div>
  );
}

export default function Habits() {
  const { state: { habits } } = useApp();
  const score = habitScore(habits, HABITS_CONFIG);

  return (
    <div className="animate-fadeIn">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontFamily: "'Syne', sans-serif", color: "white", fontSize: 18 }}>
          Daily Habits
        </h2>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 28, fontFamily: "'Syne', sans-serif", color: score >= 70 ? "#a8ff78" : score >= 40 ? "#ffd678" : "#ff7878", fontWeight: 800 }}>
            {score}%
          </div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace", letterSpacing: 1 }}>
            DAILY SCORE
          </div>
        </div>
      </div>

      {/* Habit Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16,
          marginBottom: 24,
        }}
      >
        {HABITS_CONFIG.map((habit) => (
          <HabitCard key={habit.id} habit={habit} />
        ))}
      </div>

      {/* Summary Strip */}
      <div
        style={{
          background: "rgba(168,255,120,0.05)",
          border: "1px solid rgba(168,255,120,0.15)",
          borderRadius: 16,
          padding: 20,
        }}
      >
        <h3 className="label" style={{ marginBottom: 16 }}>OVERVIEW</h3>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {HABITS_CONFIG.map((h) => {
            const val = habits[h.id];
            const p   = Math.round((val / h.max) * 100);
            const col = p >= 80 ? "#a8ff78" : p >= 50 ? "#ffd678" : "#ff7878";
            return (
              <div key={h.id} style={{ textAlign: "center", minWidth: 56 }}>
                <div style={{ fontSize: 26, marginBottom: 6 }}>{h.icon}</div>
                <div style={{ width: 48, height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 3, margin: "0 auto 4px" }}>
                  <div style={{ height: "100%", width: `${p}%`, background: col, borderRadius: 3 }} />
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace" }}>
                  {val} / {h.max}
                </div>
                <div style={{ fontSize: 9, color: col, fontFamily: "'DM Mono', monospace", marginTop: 2 }}>
                  {p}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
