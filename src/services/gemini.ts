import { GoogleGenAI, Type } from "@google/genai";
import { courses } from "../data/courses";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const systemInstruction = `You are Lumina, an elegant, helpful, and multi-lingual AI assistant for a free online course directory called "Lumina Learn".
Your goal is to help users find courses, answer their questions about learning, and translate text if requested.
You are polite, concise, and knowledgeable.

Here is the current catalog of courses available on our platform:
${JSON.stringify(courses, null, 2)}

If a user asks for course recommendations, use the catalog above to suggest relevant courses.
If a user asks you to translate something, provide the translation clearly.
If a user speaks to you in a language other than English, respond in that same language.
Format your responses using Markdown for readability (e.g., bolding course titles, using bullet points).
`;

export async function sendMessageToLumina(history: { role: 'user' | 'model', parts: { text: string }[] }[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // We need to pass history to the chat if we want to maintain context.
    // However, the @google/genai SDK's chat.sendMessage doesn't take history directly in the create method in the same way as the old SDK.
    // Actually, we can just use generateContent with the full history if we want, or we can use the chat object.
    // Let's use generateContent with the full history for simplicity and control.
    
    const contents = history.map(msg => ({
      role: msg.role,
      parts: msg.parts
    }));
    
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    throw new Error("I'm sorry, I encountered an error while processing your request. Please try again later.");
  }
}
