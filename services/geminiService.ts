import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const checkCodeWithAI = async (
  code: string, 
  taskDescription: string, 
  expectedOutput: string,
  difficulty: Difficulty
): Promise<{ passed: boolean; feedback: string }> => {
  
  // Graceful fallback if no API key is set for demo purposes
  if (!process.env.API_KEY) {
      console.warn("No API Key found. Returning mock success.");
      return { passed: true, feedback: `[${difficulty}] Great job! (Mock validation - Add API Key for AI feedback)` };
  }

  try {
    const difficultyInstruction = {
        Easy: "You are a very kind and forgiving tutor. Focus on basic logic. If it works, it passes. Give encouraging feedback.",
        Medium: "You are a standard Python tutor. Check for correctness and standard syntax.",
        Hard: "You are a strict code reviewer. Check for correctness, efficiency, and best practices (PEP 8). Be critical and give minimal hints."
    }[difficulty];

    const prompt = `
      You are a Python tutor. Difficulty Level: ${difficulty}.
      ${difficultyInstruction}
      
      Task: ${taskDescription}
      Expected Behavior: ${expectedOutput}
      
      Student Code:
      ${code}
      
      Analyze the code. 
      1. Does it solve the task correctly?
      2. Is the syntax correct?
      
      Respond with a JSON object strictly following this schema:
      {
        "passed": boolean,
        "feedback": "A short sentence explaining what is right or wrong. Keep it under 25 words."
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            passed: { type: Type.BOOLEAN },
            feedback: { type: Type.STRING },
          },
          required: ["passed", "feedback"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);

  } catch (error) {
    console.error("AI Error", error);
    return { passed: false, feedback: "Oops! My brain is foggy. Check your syntax and try again." };
  }
};

export const getTutorHelp = async (topic: string, question: string, difficulty: Difficulty): Promise<string> => {
   if (!process.env.API_KEY) {
      return "I need an API Key to help you with that! But generally, Python is great.";
  }

  try {
    const style = {
        Easy: "simple metaphors and jungle analogies",
        Medium: "clear and direct explanations",
        Hard: "concise technical terms and deeper insight"
     }[difficulty];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Explain ${topic} specifically regarding "${question}" to a student. Use ${style}. Keep it short (max 2 sentences).`,
    });
    return response.text || "I couldn't generate a hint right now.";
  } catch (e) {
    return "Connection error with the jungle server!";
  }
}