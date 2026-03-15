// =============================================
// FitCore — Nutrition API Service (Groq)
// =============================================

import { groqChat } from "./groqService";

/**
 * Search for nutritional data of a food item using Groq API
 *
 * @param {string} foodItem — e.g. "chicken breast grilled"
 * @returns {Promise<Object>} Parsed nutrition object
 */
export async function searchFoodNutrition(foodItem) {
  console.log("Searching nutrition data for:", foodItem);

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
    const responseText = await groqChat({
      user: prompt,
      temperature: 0.1,
      maxTokens: 700,
    });

    // Strip markdown fences if present
    const clean = responseText.replace(/```json|```/gi, "").trim();

    const parsed = JSON.parse(clean);
    console.log("Parsed nutrition data:", parsed);
    return parsed;
  } catch (error) {
    console.error("Nutrition search error:", error);
    throw new Error("Failed to fetch nutrition data. Please try again.");
  }
}
