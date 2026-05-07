import { GoogleGenAI } from "@google/genai";
import { StudyState, Task, Subject, StudySession } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getStudySuggestions(state: { 
  tasks: Task[], 
  subjects: Subject[], 
  sessions: StudySession[] 
}) {
  if (!process.env.GEMINI_API_KEY) return "Set your API key to get AI suggestions!";

  const prompt = `
    You are an AI study coach. Analyze the following student data and provide 3 concise, highly actionable productivity tips.
    
    Current Tasks: ${state.tasks.filter(t => !t.completed).length} pending
    Subjects: ${state.subjects.map(s => s.name).join(", ")}
    Recent Focus Time (last 7 days): ${state.sessions.filter(s => s.type === 'focus').length} sessions

    Identify:
    1. A subject that might be neglected.
    2. A recommendation for their next study block.
    3. A motivational tip based on their workload.

    Return the tips as a single string with each tip on a new line starting with a bullet point.
    Keep it professional, encouraging, and brief.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Keep up the great work! Consistent effort is the key to success.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Focus on your most difficult task first today. You've got this!";
  }
}
