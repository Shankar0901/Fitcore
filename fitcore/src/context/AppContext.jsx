// =============================================
// FitCore — Global App Context
// =============================================

import { createContext, useContext, useReducer, useCallback } from "react";
import { DEFAULT_HABITS } from "../utils/constants";
import { uid } from "../utils/helpers";

// ── Initial State ──────────────────────────────
const initialState = {
  habits:  { ...DEFAULT_HABITS },
  foodLog: [],
  activeTab: "dashboard",
  currentUser: null,
  isAuthenticated: false,
};

// ── Action Types ───────────────────────────────
export const ACTIONS = {
  SET_TAB:         "SET_TAB",
  UPDATE_HABIT:    "UPDATE_HABIT",
  ADD_FOOD:        "ADD_FOOD",
  REMOVE_FOOD:     "REMOVE_FOOD",
  CLEAR_FOOD_LOG:  "CLEAR_FOOD_LOG",
  SET_USER:        "SET_USER",
  LOGOUT_USER:     "LOGOUT_USER",
};

// ── Reducer ────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_TAB:
      return { ...state, activeTab: action.payload };

    case ACTIONS.UPDATE_HABIT:
      return {
        ...state,
        habits: { ...state.habits, [action.payload.id]: action.payload.value },
      };

    case ACTIONS.ADD_FOOD:
      return {
        ...state,
        foodLog: [...state.foodLog, { ...action.payload, id: uid() }],
      };

    case ACTIONS.REMOVE_FOOD:
      return {
        ...state,
        foodLog: state.foodLog.filter((f) => f.id !== action.payload),
      };

    case ACTIONS.CLEAR_FOOD_LOG:
      return { ...state, foodLog: [] };

    case ACTIONS.SET_USER:
      return {
        ...state,
        currentUser: action.payload,
        isAuthenticated: !!action.payload,
      };

    case ACTIONS.LOGOUT_USER:
      return { ...initialState };

    default:
      return state;
  }
}

// ── Context ────────────────────────────────────
const AppContext = createContext(null);

// ── Provider ───────────────────────────────────
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const setTab       = useCallback((tab)   => dispatch({ type: ACTIONS.SET_TAB, payload: tab }), []);
  const updateHabit  = useCallback((id, value) => dispatch({ type: ACTIONS.UPDATE_HABIT, payload: { id, value } }), []);
  const addFood      = useCallback((item)  => dispatch({ type: ACTIONS.ADD_FOOD, payload: item }), []);
  const removeFood   = useCallback((id)    => dispatch({ type: ACTIONS.REMOVE_FOOD, payload: id }), []);
  const clearFoodLog = useCallback(()      => dispatch({ type: ACTIONS.CLEAR_FOOD_LOG }), []);
  const setUser      = useCallback((user)  => dispatch({ type: ACTIONS.SET_USER, payload: user }), []);
  const logout       = useCallback(()      => dispatch({ type: ACTIONS.LOGOUT_USER }), []);

  return (
    <AppContext.Provider value={{ state, setTab, updateHabit, addFood, removeFood, clearFoodLog, setUser, logout }}>
      {children}
    </AppContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within <AppProvider>");
  return ctx;
}
