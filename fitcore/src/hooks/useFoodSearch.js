// =============================================
// FitCore — useFoodSearch Hook
// =============================================

import { useState, useCallback } from "react";
import { searchFoodNutrition } from "../utils/nutritionApi";

/**
 * Manages the food search state and API call lifecycle.
 */
export function useFoodSearch() {
  const [query,   setQuery]   = useState("");
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const search = useCallback(async () => {
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    setResult(null);
    setError("");

    try {
      const data = await searchFoodNutrition(trimmed);
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not find nutrition data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [query]);

  const clear = useCallback(() => {
    setQuery("");
    setResult(null);
    setError("");
  }, []);

  return { query, setQuery, result, loading, error, search, clear };
}
