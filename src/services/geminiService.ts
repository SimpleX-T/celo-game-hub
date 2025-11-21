import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateText = async (prompt: string): Promise<string> => {
  if (!ai) throw new Error("API Key not found");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini Generate Error:", error);
    throw error;
  }
};

export const getHint = async (answer: string, category: string): Promise<string> => {
  if (!ai) return "Gemini is sleeping... (No API Key)";
  try {
    const prompt = `I am playing a game where I need to guess a location or word based on 4 images.
    The answer is "${answer}" and the category is "${category}".
    Give me a cryptic but helpful hint in one short sentence (max 10 words).
    Do not use the word "${answer}" in the hint.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Look closely at the details.";
  } catch (error) {
    console.error("Hint generation failed:", error);
    return "Hints are currently unavailable.";
  }
};

export const generateLevel = async (continent: string, difficulty: string): Promise<any> => {
  if (!ai) throw new Error("Gemini API Key missing");

  const prompt = `Generate a single game level for a geography guessing game.
  Target Region: ${continent}
  Difficulty: ${difficulty}

  Return ONLY a valid JSON object with this exact structure (no markdown, no extra text):
  {
    "category": "City" | "Country" | "Landmark",
    "answer": "NAME_IN_CAPS",
    "image_keywords": ["keyword1", "keyword2", "keyword3", "keyword4"]
  }

  Rules:
  - Answer must be a famous place in ${continent}.
  - If difficulty is 'hard', choose less obvious places.
  - image_keywords should be visual descriptions to search for images (e.g. "Eiffel Tower street view", "Paris cafe").
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || "{}";
    // Clean up markdown code blocks if present
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Level generation failed:", error);
    // Fallback level
    return {
      category: "City",
      answer: "PARIS",
      image_keywords: ["Eiffel Tower", "Louvre Museum", "Arc de Triomphe", "Seine River"]
    };
  }
};
