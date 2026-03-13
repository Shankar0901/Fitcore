// =============================================
// FitCore — Nutrition API Service
// =============================================

import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || "";
const client = new GoogleGenerativeAI(API_KEY);
const model = client.getGenerativeModel({ model: "gemini-2.0-flash" });

/**
 * Search for nutritional data of a food item using Gemini API
 *
 * @param {string} foodItem — e.g. "chicken breast grilled"
 * @returns {Promise<Object>} Parsed nutrition object
 */
export async function searchFoodNutrition(foodItem) {
  console.log("🔍 Searching nutrition data for:", foodItem);
  console.log("🔑 API Key loaded:", process.env.REACT_APP_GEMINI_API_KEY ? "✅ Yes" : "❌ No");
  
  if (!process.env.REACT_APP_GEMINI_API_KEY) {
    throw new Error("Gemini API key not found. Check your .env file.");
  }
  
  const prompt = `You are a nutrition expert. Find detailed nutritional information for: "${foodItem}"

Return ONLY a valid JSON object (no markdown, no explanation):
{
  "name": "official food name",
  "description": "brief description (brand, raw/cooked, etc.)",
  "calories": number per 100g,
  "protein": number grams per 100g,
  "carbs": number grams per 100g,
  "fat": number grams per 100g,
  "fiber": number grams per 100g,
  "sugar": number grams per 100g,
  "sodium": number mg per 100g,
  "serving_size": number,
  "serving_unit": "e.g. '1 cup', '1 piece'",
  "source": "data source name"
}`;

  try {
    console.log("📤 Sending request to Gemini API...");
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    console.log("📝 Raw response:", responseText);
    
    // Strip markdown fences if present
    const clean = responseText.replace(/```json|```/gi, "").trim();
    
    const parsed = JSON.parse(clean);
    console.log("✅ Parsed nutrition data:", parsed);
    return parsed;
  } catch (error) {
    console.error("❌ Nutrition search error:", error);
    console.error("Error details:", {
      message: error.message,
      code: error.code,
      status: error.status,
    });
    throw new Error("Failed to fetch nutrition data. Please try again.");
  }
}
