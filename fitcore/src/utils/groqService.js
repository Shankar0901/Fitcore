// =============================================
// Groq AI Service (OpenAI-compatible API)
// =============================================

const API_KEY = process.env.REACT_APP_GROQ_API_KEY || "";
const DEFAULT_MODEL = process.env.REACT_APP_GROQ_MODEL || "llama-3.3-70b-versatile";
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

async function groqChat({ system, user, temperature = 0.2, maxTokens = 800 }) {
  if (!API_KEY) {
    throw new Error("Groq API key not found. Check your .env file.");
  }

  const messages = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: user });

  const res = await fetch(GROQ_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      messages,
      temperature,
      max_tokens: maxTokens,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq API error: ${res.status} ${errText}`);
  }

  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || "";
}

export const groqService = {
  async mealPlanner(preferences) {
    const prompt = `You are a professional nutritionist. Based on these preferences: ${preferences}
    
Please suggest 5 healthy meal options with:
- Meal name
- Key ingredients
- Estimated macros (protein, carbs, fat)
- Preparation time
- Brief preparation tips

Format your response clearly with bullet points.`;

    return groqChat({ user: prompt, temperature: 0.4, maxTokens: 900 });
  },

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

    return groqChat({ user: prompt, temperature: 0.3, maxTokens: 900 });
  },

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

    return groqChat({ user: prompt, temperature: 0.4, maxTokens: 900 });
  },

  async healthChat(question) {
    const prompt = `You are a health and fitness advisor. Answer this question based on general health knowledge:

"${question}"

Provide a helpful, evidence-based response. If appropriate, suggest when to consult a healthcare professional.`;

    return groqChat({ user: prompt, temperature: 0.5, maxTokens: 900 });
  },

  isConfigured() {
    return !!API_KEY;
  },
};

export { groqChat };
export default groqService;
