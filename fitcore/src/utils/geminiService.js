// =============================================
// Gemini AI Service
// =============================================

import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || "";

const client = new GoogleGenerativeAI(API_KEY);
const model = client.getGenerativeModel({ model: "gemini-2.0-flash" });

export const geminiService = {
  // ── Meal Planner ───────────────────────────
  async mealPlanner(preferences) {
    const prompt = `You are a professional nutritionist. Based on these preferences: ${preferences}
    
Please suggest 5 healthy meal options with:
- Meal name
- Key ingredients
- Estimated macros (protein, carbs, fat)
- Preparation time
- Brief preparation tips

Format your response clearly with bullet points.`;

    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error("Meal planner error:", error);
      throw new Error("Failed to generate meal suggestions");
    }
  },

  // ── Nutrition Analyzer ─────────────────────
  async analyzeNutrition(foodLog) {
    const foodSummary = foodLog
      .map((f) => `${f.name}: ${f.protein}g protein, ${f.carbs}g carbs, ${f.fat}g fat`)
      .join("\n");

    const prompt = `You are a nutrition expert. Analyze this food log:

${foodSummary}

Provide:
1. Overall nutritional balance assessment
2. Macro distribution analysis (are they meeting daily goals?)
3. 2-3 specific recommendations for improvement
4. Positive observations about their choices

Keep response concise and actionable.`;

    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error("Nutrition analysis error:", error);
      throw new Error("Failed to analyze nutrition");
    }
  },

  // ── Workout Recommender ────────────────────
  async recommendWorkout(goals, fitnessLevel, timeAvailable) {
    const prompt = `You are a certified fitness trainer. Based on:
- Goals: ${goals}
- Fitness Level: ${fitnessLevel}
- Time Available: ${timeAvailable} minutes

Suggest a workout routine with:
1. Warm-up (2 minutes)
2. Main exercises (name, reps/duration, rest period)
3. Cool down (2 minutes)
4. Modification options for beginners/advanced
5. Safety tips

Format clearly with numbered sections.`;

    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error("Workout recommendation error:", error);
      throw new Error("Failed to generate workout plan");
    }
  },

  // ── Health Chat (General Q&A) ──────────────
  async healthChat(question) {
    const prompt = `You are a health and fitness advisor. Answer this question based on general health knowledge:

"${question}"

Provide a helpful, evidence-based response. If appropriate, suggest when to consult a healthcare professional.`;

    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error("Health chat error:", error);
      throw new Error("Failed to get response");
    }
  },

  // ── Check API Key ──────────────────────────
  isConfigured() {
    return !!API_KEY;
  },
};

export default geminiService;
