# 🏋️ FitCore — AI-Powered Health & Fitness Dashboard

A sleek, dark-themed fitness dashboard built with React. Track your daily nutrition, search for food with real-time AI-powered web data, and log healthy habits.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🍽️ Food Search | Type any food — AI searches the web for real nutrition data |
| 📊 Calorie Tracker | Live remaining calories with daily goal progress |
| 💪 Macro Rings | Animated circular progress for Protein, Carbs, Fat, Water |
| ✅ Habit Tracker | Log Water, Sleep, Steps, Workout, Meditation with +/− controls |
| 📋 Food Log | Full table with per-item and total macros |
| 🧮 Daily Score | Auto-calculated habit score across all tracked habits |

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
cd fitcore
npm install
```

### 2. Start development server

```bash
npm start
```

Opens at **http://localhost:3000**

### 3. Production build

```bash
npm run build
```

Output in `build/` folder — ready to deploy to Vercel, Netlify, or any static host.

---

## 📁 Project Structure

```
fitcore/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── index.jsx               # React entry point
│   ├── App.jsx                 # Root component + tab router
│   ├── styles/
│   │   └── global.css          # CSS variables, animations, utilities
│   ├── context/
│   │   └── AppContext.jsx      # Global state (useReducer + Context API)
│   ├── hooks/
│   │   ├── useFoodTotals.js    # Aggregated nutrition totals
│   │   └── useFoodSearch.js    # Food search API state manager
│   ├── utils/
│   │   ├── constants.js        # Goals, habits config, API config
│   │   ├── helpers.js          # Pure utility functions
│   │   └── nutritionApi.js     # Anthropic API integration
│   └── components/
│       ├── shared/
│       │   ├── Header.jsx      # Sticky header + navigation tabs
│       │   ├── MacroRing.jsx   # SVG circular progress ring
│       │   └── ProgressBar.jsx # Horizontal progress bar
│       ├── Dashboard/
│       │   └── Dashboard.jsx   # Overview: calorie hero + macros + log
│       ├── Food/
│       │   └── Food.jsx        # Search, result card, serving size, log table
│       └── Habits/
│           └── Habits.jsx      # Habit cards + daily score overview
├── package.json
└── README.md
```

---

## 🏗️ Architecture

### State Management
Global state lives in `AppContext.jsx` using React's built-in `useReducer` + `Context API`. No external state libraries needed.

### API Integration
`nutritionApi.js` calls the **Anthropic Messages API** with the `web_search` tool enabled — Claude searches nutrition databases (USDA, Nutritionix, CalorieKing, etc.) and returns structured JSON.

### Custom Hooks
- `useFoodTotals` — derives calorie/macro totals from the food log
- `useFoodSearch` — manages search query, loading, error, and result state

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0a0a0f` |
| Accent Green | `#a8ff78` |
| Accent Teal | `#78ffd6` |
| Accent Yellow | `#ffd678` |
| Display Font | Syne (700, 800) |
| Mono Font | DM Mono (300, 400, 500) |

---

## 📦 Dependencies

- **react** `^18.2.0`
- **react-dom** `^18.2.0`
- **react-scripts** `5.0.1`

No UI library. No state library. Pure React + CSS-in-JS.

---

## 🔧 Customisation

Edit `src/utils/constants.js` to change:
- `DAILY_GOALS` — calorie and macro targets
- `HABITS_CONFIG` — add/remove habits, change max values
- `API_MODEL` — swap Claude model version
