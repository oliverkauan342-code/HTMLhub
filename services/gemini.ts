
import { GoogleGenAI } from "@google/genai";

export const getGameDescriptionSuggestion = async (title: string): Promise<string> => {
  // Initialize with the standard apiKey from environment variables
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, exciting 2-sentence description for a web game titled "${title}". Focus on being catchy and professional.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100,
      }
    });
    return response.text.trim() || "An amazing new game added to HTMLhub!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Play this awesome HTML game on HTMLhub!";
  }
};
