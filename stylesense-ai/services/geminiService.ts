
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { UserPreferences, OutfitRecommendation, AnalysisResult } from "../types";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateOutfitRecommendations = async (prefs: UserPreferences): Promise<OutfitRecommendation[]> => {
  const ai = getAIClient();
  const prompt = `Act as a world-class fashion stylist. Based on the following user profile, generate 3 distinct outfit recommendations.
  
  User Profile:
  - Style: ${prefs.styleType}
  - Vibe: ${prefs.vibe}
  - Preferred Colors: ${prefs.colorPalette.join(', ')}
  - Body Type: ${prefs.bodyType}
  
  Provide high-fashion, practical, and trendy suggestions.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            items: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            stylingTips: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            occasion: { type: Type.STRING }
          },
          required: ['title', 'description', 'items', 'stylingTips', 'occasion']
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || '[]');
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return [];
  }
};

export const analyzeFashionImage = async (base64Image: string, mimeType: string): Promise<AnalysisResult> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType } },
        { text: "Analyze this piece of clothing or outfit. Identify the items, describe the aesthetic, and suggest 3 ways to style it for different occasions." }
      ]
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          detectedItems: { type: Type.ARRAY, items: { type: Type.STRING } },
          feedback: { type: Type.STRING },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['detectedItems', 'feedback', 'suggestions']
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    console.error("Failed to parse vision analysis", e);
    return { detectedItems: [], feedback: "Error analyzing image", suggestions: [] };
  }
};

export const getStylistChatResponse = async (history: { role: 'user' | 'model', content: string }[]) => {
  const ai = getAIClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are StyleSense, a luxury AI fashion consultant. You are expert in color theory, textiles, current trends (2024-2025), and body-positive styling. Keep your tone sophisticated, encouraging, and concise.",
    }
  });

  // Since we use the chat object, we don't pass full history to sendMessage usually, 
  // but to maintain state in this SPA without a backend, we can simulate or just send the latest.
  // For simplicity, we'll send the latest message.
  const lastMessage = history[history.length - 1].content;
  const response = await chat.sendMessage({ message: lastMessage });
  return response.text;
};
