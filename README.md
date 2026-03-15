# FitCore - AI-Powered Health & Fitness Dashboard

FitCore is a React-based fitness dashboard that helps users track daily nutrition, habits, and progress. It includes AI-powered tools for nutrition analysis, meal planning, workout recommendations, and health Q&A.

## Links
- Repository: https://github.com/Shankar0901/Fitcore
- Live Demo: https://fitproject1233.web.app (Firebase Hosting, if deployed)

## Features
- Food search with AI-powered nutrition data
- Calorie and macro tracking with daily goals
- Habit tracker with daily score
- AI tools: meal planner, nutrition analyzer, workout recommender, health chat
- Responsive dashboard UI

## Tech Stack
- React 18 (Create React App)
- Groq API (OpenAI-compatible) for AI features
- Firebase Hosting (optional)

## Getting Started
1. `cd fitcore`
2. `npm install`
3. Create `fitcore/.env` with:

```env
REACT_APP_GROQ_API_KEY=your_api_key
REACT_APP_GROQ_MODEL=llama-3.3-70b-versatile
```

4. `npm start`

## Build
`npm run build`

## Deploy (Firebase Hosting)
1. `npm run build`
2. `firebase deploy`

## Project Structure
- `fitcore/src/components` UI components
- `fitcore/src/utils` API clients and helpers
- `fitcore/src/styles` global styles and theme
