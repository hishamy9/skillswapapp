import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, TradeMatch } from '../types';

const apiKey = process.env.API_KEY || '';
// Initialize client only when needed to prevent errors if key is missing during render
let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient && apiKey) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const findSmartMatches = async (
  currentUser: UserProfile,
  community: UserProfile[]
): Promise<TradeMatch[]> => {
  const ai = getAiClient();
  if (!ai) {
    console.warn("No API Key available for Gemini");
    return [];
  }

  const prompt = `
    Analyze the following user profiles to find the best barter/skill-swap matches.
    
    Current User: ${JSON.stringify({
      name: currentUser.name,
      offers: currentUser.skillsOffered.map(s => s.name),
      wants: currentUser.skillsWanted
    })}

    Community: ${JSON.stringify(community.map(u => ({
      id: u.id,
      name: u.name,
      offers: u.skillsOffered.map(s => s.name),
      wants: u.skillsWanted
    })))}

    Find users in the community where:
    1. The Community User OFFERS something the Current User WANTS.
    2. The Current User OFFERS something the Community User WANTS.
    
    This is a double-coincidence of wants (Barter).
    If a direct perfect match isn't found, find the closest semantic match (e.g., "React" matches "Web Development").

    Return a JSON array of matches.
  `;

  try {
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
              partnerId: { type: Type.STRING },
              score: { type: Type.NUMBER, description: "Compatibility score 0-100" },
              reasoning: { type: Type.STRING, description: "Why this is a good match" },
              pitch: { type: Type.STRING, description: "A friendly 1-sentence opening line for the current user to send." },
              matchedSkills: {
                type: Type.OBJECT,
                properties: {
                  offering: { type: Type.STRING, description: "What the partner wants that you have" },
                  receiving: { type: Type.STRING, description: "What you want that the partner has" }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as TradeMatch[];
    }
    return [];

  } catch (error) {
    console.error("Error finding matches with Gemini:", error);
    return [];
  }
};

export const generateBarterAdvice = async (match: TradeMatch): Promise<string> => {
   const ai = getAiClient();
   if (!ai) return "Focus on mutual value and clear deliverables.";

   try {
     const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Give 3 short bullet points of advice for negotiating a service swap between a ${match.matchedSkills.offering} provider and a ${match.matchedSkills.receiving} provider. Keep it professional yet casual.`
     });
     return response.text || "Focus on clear timelines.";
   } catch (e) {
     return "Ensure you define the scope of work clearly before starting.";
   }
}

export const generateIntroMessage = async (
  currentUser: UserProfile, 
  partnerName: string, 
  match: TradeMatch
): Promise<string> => {
   const ai = getAiClient();
   const fallback = `Hi ${partnerName}, I noticed we might be a great match for a skill swap! I can help with ${match.matchedSkills.offering} and I'm looking for help with ${match.matchedSkills.receiving}. Would you be interested in chatting?`;
   
   if (!ai) return fallback;

   try {
     const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Draft a short, high-energy, and professional direct message from ${currentUser.name} to ${partnerName} proposing a skill swap.
        
        Context:
        - Sender offers: ${match.matchedSkills.offering}
        - Recipient offers: ${match.matchedSkills.receiving}
        
        Goal: Propose a quick chat to discuss a barter.
        Constraint: Keep it under 2 sentences. Make it sound like a busy professional reaching out to another.`
     });
     return response.text || fallback;
   } catch (e) {
     return fallback;
   }
}