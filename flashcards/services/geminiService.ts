
import { GoogleGenAI, Type } from "@google/genai";
import type { Flashcard } from '../types';

if (!process.env.API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // Perhaps disable AI features or show a message to the user.
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const flashcardSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      front: {
        type: Type.STRING,
        description: 'The front side of the flashcard (a question or term).',
      },
      back: {
        type: Type.STRING,
        description: 'The back side of the flashcard (the answer or definition).',
      },
    },
    required: ['front', 'back'],
  },
};

export const generateFlashcards = async (topic: string, count: number): Promise<Omit<Flashcard, 'id'>[]> => {
  try {
    const prompt = `Generate ${count} flashcards about "${topic}". For each flashcard, provide a front (question/term) and a back (answer/definition).`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: flashcardSchema,
      },
    });

    const jsonText = response.text.trim();
    const generatedCards = JSON.parse(jsonText);

    if (!Array.isArray(generatedCards)) {
        throw new Error("AI response is not an array.");
    }

    return generatedCards.map(card => ({
        front: card.front || '',
        back: card.back || ''
    }));

  } catch (error) {
    console.error("Error generating flashcards with Gemini:", error);
    throw new Error("Failed to generate flashcards. Please check the topic or try again later.");
  }
};
