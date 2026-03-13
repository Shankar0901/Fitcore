// =============================================
// FitCore — Utility Helpers
// =============================================

/**
 * Clamp a number between min and max.
 */
export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Calculate percentage of value toward goal (capped at 100).
 */
export const pct = (value, goal) => Math.min(100, Math.round((value / goal) * 100));

/**
 * Round to N decimal places.
 */
export const round = (value, decimals = 1) =>
  Math.round(value * 10 ** decimals) / 10 ** decimals;

/**
 * Scale a per-100g nutrient value to a given serving size.
 */
export const scaleNutrient = (per100g, servingGrams, decimals = 1) =>
  round((per100g * servingGrams) / 100, decimals);

/**
 * Format today's date as a readable string.
 */
export const formatTodayDate = () =>
  new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    month:   "long",
    day:     "numeric",
  }).toUpperCase();

/**
 * Generate a simple unique ID (timestamp + random suffix).
 */
export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

/**
 * Determine calorie status color based on remaining vs goal.
 */
export const calorieColor = (remaining) => {
  if (remaining < 0)   return "#ff7878"; // over goal
  if (remaining < 200) return "#ffd678"; // close to goal
  return "#a8ff78";                      // healthy
};

/**
 * Calculate an overall habit score (0-100) across all habit values.
 */
export const habitScore = (habits, habitsConfig) => {
  const scores = habitsConfig.map((h) => clamp(habits[h.id] / h.max, 0, 1));
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100);
};
