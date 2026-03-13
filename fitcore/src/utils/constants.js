// =============================================
// FitCore — App Constants
// =============================================

export const API_URL = "https://api.anthropic.com/v1/messages";
export const API_MODEL = "claude-sonnet-4-20250514";

// ── Daily Nutrition Goals ──────────────────────
export const DAILY_GOALS = {
  calories: 2000,
  protein:  150,   // grams
  carbs:    250,   // grams
  fat:       65,   // grams
  water:      8,   // glasses
};

// ── Habits Config ──────────────────────────────
export const HABITS_CONFIG = [
  { id: "water",      label: "Water",     icon: "💧", unit: "glasses", max: 12,    step: 1    },
  { id: "sleep",      label: "Sleep",     icon: "😴", unit: "hours",   max: 12,    step: 0.5  },
  { id: "steps",      label: "Steps",     icon: "👟", unit: "steps",   max: 15000, step: 500  },
  { id: "workout",    label: "Workout",   icon: "🏋️", unit: "mins",    max: 120,   step: 5    },
  { id: "meditation", label: "Meditation",icon: "🧘", unit: "mins",    max: 60,    step: 5    },
];

// ── Default Habit Values ───────────────────────
export const DEFAULT_HABITS = {
  water:      0,
  sleep:      7,
  steps:      0,
  workout:    0,
  meditation: 0,
};

// ── Macro Display Config ───────────────────────
export const MACRO_CONFIG = [
  { key: "protein",  label: "PROTEIN", color: "#a8ff78", goal: DAILY_GOALS.protein, unit: "g"  },
  { key: "carbs",    label: "CARBS",   color: "#78ffd6", goal: DAILY_GOALS.carbs,   unit: "g"  },
  { key: "fat",      label: "FAT",     color: "#ffd678", goal: DAILY_GOALS.fat,     unit: "g"  },
];

// ── Quick Serving Sizes (grams) ────────────────
export const QUICK_SERVINGS = [50, 100, 150, 200, 250];

// ── Navigation Tabs ────────────────────────────
export const NAV_TABS = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "food",      label: "Food",      icon: "🍽️" },
  { id: "habits",    label: "Habits",    icon: "✅" },
  { id: "meals",     label: "Meal Plan", icon: "🍽️" },
  { id: "nutrition", label: "Analysis",  icon: "📊" },
  { id: "workout",   label: "Workout",   icon: "🏋️" },
  { id: "chat",      label: "Chat",      icon: "💬" },
];
