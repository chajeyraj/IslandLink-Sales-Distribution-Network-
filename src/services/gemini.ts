import {GoogleGenAI} from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const analyzeSalesData = async (data: any) => {
  const prompt = `Analyze the following sales data and provide 3 key insights and 2 recommendations for improvement. Data: ${JSON.stringify(data)}`;
  const result = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: [{ parts: [{ text: prompt }] }],
  });
  return result.text;
};

export const getInventoryAssistant = async (inventory: any, query: string) => {
  const prompt = `You are an inventory assistant for IslandLink. Current inventory: ${JSON.stringify(inventory)}. User query: ${query}`;
  const result = await ai.models.generateContent({
    model: "gemini-1.5-flash",
    contents: [{ parts: [{ text: prompt }] }],
  });
  return result.text;
};
