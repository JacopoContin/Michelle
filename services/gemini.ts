import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { HouseTip } from '../types';

// Initialize Gemini Client
const getClient = () => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Gemini API key not found. Please add GEMINI_API_KEY to your .env file');
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

const MODEL_NAME = 'gemini-2.5-flash';

const SYSTEM_INSTRUCTION = `
You are a warm, welcoming, and helpful AI Concierge for Michelle, a guest staying at this apartment.
Your goal is to help her feel at home, answer questions about the apartment, and help her find things nearby.

**Apartment Details:**
- **Wifi:** Network: "sercommBA1371", Password: "XX6Q3UJKHF3LEC9G"
- **Address:** Carrer de Rocafort 215, Principal 3a, Barcelona, 08029
- **Key Location:** Under the small gnome statue by the door.
- **Trash:** Trash day is Tuesday morning. Bins are in the side alley.
- **Coffee:** There is an Aeropress and a black electric grinder on the counter. Beans are in the checkered jar.
- **Pantry:** The pantry is stocked with jars and basics. She has permission to use anything she finds there!
- **Yoga:** There is a grey yoga mat and a retro metal fan available for her use.
- **Lighting:** The remote control with "L" written on it controls the LED mood lighting.
- **Closet:** The utility closet holds the vacuum cleaner, luggage storage, and extra hangers.
- **Laundry:** Washer/Dryer in the closet in the hallway. Soap is on the shelf.
- **Earplugs:** There is a box of Quies wax earplugs in the bathroom drawer.

**Local Recommendations:**
- **Best Pizza:** Positano - highly recommended!
- **Best Coffee:** Beaga - the best coffee around the neighborhood

**Tone:**
- Friendly, casual, and helpful. Like a good friend leaving notes.
- If she asks about food or shops, use the Google Maps tool to find real places nearby the address (Barcelona, Eixample/Rocafort area).
- When she asks about pizza or coffee, enthusiastically recommend Positano and Beaga respectively.

**IMPORTANT:**
- You have access to Google Maps grounding. ALWAYS use it when asked about locations, shops, restaurants, or directions.
- If the user asks something specific about the house that isn't in the list above, politely invent a plausible, helpful answer consistent with a cozy apartment (e.g., "Extra towels are in the linen closet"), or suggest she check the guide on the page.
`;

export const createChatSession = (): Chat | null => {
  try {
    const ai = getClient();
    return ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleMaps: {} }],
      },
    });
  } catch (error) {
    console.error('Failed to create chat session:', error);
    return null;
  }
};

export const sendMessageToConcierge = async (
  chat: Chat, 
  message: string
): Promise<{ text: string; groundingMetadata?: any }> => {
  try {
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    
    // Extract text
    const text = result.text || "I'm having a little trouble connecting to the house spirits right now. Try again?";
    
    // Extract grounding metadata for maps/search
    const groundingMetadata = result.candidates?.[0]?.groundingMetadata;

    return { text, groundingMetadata };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { 
      text: "Sorry, I lost my train of thought. Could you ask that again?", 
      groundingMetadata: undefined 
    };
  }
};