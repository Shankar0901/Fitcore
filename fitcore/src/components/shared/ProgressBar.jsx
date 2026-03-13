// =============================================
// FitCore — ProgressBar
// =============================================

/**
 * A simple horizontal progress bar.
 *
 * Props:
 *   value     {number}  — current value
 *   max       {number}  — maximum value
 *   color     {string}  — bar fill color or gradient string
 *   height    {number}  — bar height in px (default 6)
 *   animate   {boolean} — CSS transition on width (default true)
 */
export default function ProgressBar({
  value,
  max,
  color = "linear-gradient(90deg, #a8ff78, #78ffd6)",
  height = 6,
  animate = true,
}) {
  const pct = Math.min(100, (value / max) * 100);

  return (
    <div
      style={{
        height,
        background: "rgba(255,255,255,0.08)",
        borderRadius: height / 2,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: color,
          borderRadius: height / 2,
          transition: animate ? "width 0.5s ease" : "none",
        }}
      />
    </div>
  );
}
