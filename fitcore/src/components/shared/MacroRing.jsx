// =============================================
// FitCore — MacroRing (Circular Progress SVG)
// =============================================

/**
 * Renders a circular progress ring for a macro nutrient.
 *
 * Props:
 *   value    {number}  — current amount
 *   goal     {number}  — daily goal
 *   color    {string}  — stroke color
 *   label    {string}  — label beneath ring
 *   unit     {string}  — unit text inside ring (default "g")
 *   size     {number}  — SVG dimensions in px (default 72)
 *   stroke   {number}  — ring stroke width (default 6)
 */
export default function MacroRing({
  value,
  goal,
  color,
  label,
  unit = "g",
  size = 72,
  stroke = 6,
}) {
  const cx = size / 2;
  const cy = size / 2;
  const r  = cx - stroke;
  const circ = 2 * Math.PI * r;
  const progress = Math.min(100, (value / goal) * 100);
  const dash = (progress / 100) * circ;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Track */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke="var(--surface-6)"
          strokeWidth={stroke}
        />
        {/* Progress */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{ transition: "stroke-dasharray 0.8s ease" }}
        />
        {/* Value */}
        <text
          x={cx} y={cy + 4}
          textAnchor="middle"
          fill="var(--color-text)"
          fontSize={size * 0.18}
          fontWeight="700"
          fontFamily="'DM Mono', monospace"
        >
          {Math.round(value)}
        </text>
        {/* Unit */}
        <text
          x={cx} y={cy + size * 0.2}
          textAnchor="middle"
          fill="var(--text-400)"
          fontSize={size * 0.11}
          fontFamily="'DM Mono', monospace"
        >
          {unit}
        </text>
      </svg>

      <span style={{
        fontSize: 11,
        color: "var(--text-500)",
        fontFamily: "'DM Mono', monospace",
        letterSpacing: 1,
        textTransform: "uppercase",
      }}>
        {label}
      </span>
    </div>
  );
}

