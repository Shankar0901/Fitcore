// =============================================
// FitCore — useFoodTotals Hook
// =============================================

import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { DAILY_GOALS } from "../utils/constants";
import { pct } from "../utils/helpers";

/**
 * Computes aggregated nutrition totals from the food log
 * and derives progress percentages toward daily goals.
 */
export function useFoodTotals() {
  const { state: { foodLog } } = useApp();

  const totals = useMemo(
    () =>
      foodLog.reduce(
        (acc, item) => ({
          calories: acc.calories + item.calories,
          protein:  acc.protein  + item.protein,
          carbs:    acc.carbs    + item.carbs,
          fat:      acc.fat      + item.fat,
          fiber:    acc.fiber    + (item.fiber  || 0),
          sugar:    acc.sugar    + (item.sugar  || 0),
          sodium:   acc.sodium   + (item.sodium || 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 }
      ),
    [foodLog]
  );

  const progress = useMemo(
    () => ({
      calories: pct(totals.calories, DAILY_GOALS.calories),
      protein:  pct(totals.protein,  DAILY_GOALS.protein),
      carbs:    pct(totals.carbs,    DAILY_GOALS.carbs),
      fat:      pct(totals.fat,      DAILY_GOALS.fat),
    }),
    [totals]
  );

  const caloriesLeft = DAILY_GOALS.calories - totals.calories;

  return { totals, progress, caloriesLeft };
}
