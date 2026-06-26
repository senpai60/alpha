import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export const askGemini = async (question) => {
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash",
    input: question,
  });
  return interaction.output_text;
};
