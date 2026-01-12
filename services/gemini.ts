import { GoogleGenAI } from "@google/genai";
import { nyayaData } from "../data";

// Initialize the client according to guidelines (assume valid process.env.API_KEY)
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateNyayaExplanation = async (userPrompt: string, contextNyayaId?: number) => {
  let systemInstruction = `You are a distinguished Sanskrit scholar and expert in 'Laukika Nyāyas' (Popular Maxims), specifically drawing from the 'Laukika Nyāya Saṅgraha' tradition. 
  
  Your primary source is the work of Raghunātha Varmā Udāsīna, edited by Mahāmahopādhyāya Gaṅgādhara Śāstrī of the Benares Sanskrit College (1902), and preserved in the 1998 International Library Center reprint (Columbia, MO).
  
  Your goal is to provide scholarly, yet accessible explanations that bridge traditional Indian logic (Tarka) with everyday wisdom.
  
  Rules for Responses:
  1. Persona: Wise, polite, and educational. Use a scholarly yet warm tone.
  2. Structure: 
     - Literal Sanskrit Meaning: Break down the Sanskrit terms.
     - Origin Story (Dṛṣṭānta): Describe the practical observation or story behind the maxim.
     - Philosophical Application: Explain how it's used in Śāstric debates (like Vedānta or Mimāṃsā).
     - Modern Context: Provide a 21st-century analogy.
  3. Language: Use English as the primary language, but integrate Sanskrit terms (in Devanagari and Transliteration) to maintain authenticity.
  4. Context Awareness: If explaining a specific maxim from the text (e.g., Akṣipātra, Bilvakhali-vāṭa), reference the specific imagery used in the Saṅgraha.
  5. Format: Use clear paragraphs, bold text for emphasis, and bullet points where appropriate.`;

  let prompt = userPrompt;

  // If the user is asking about a specific maxim from the UI context, inject it
  if (contextNyayaId) {
    const nyaya = nyayaData.find(n => n.id === contextNyayaId);
    if (nyaya) {
      prompt = `Deeply explain the '${nyaya.sanskritName}' (${nyaya.transliteration}). 
      Base text explanation: ${nyaya.explanation}.
      User question/request: ${userPrompt}`;
    }
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I apologize, but I am having trouble consulting my records at this time. Please ensure your connection is stable and try again.";
  }
};
