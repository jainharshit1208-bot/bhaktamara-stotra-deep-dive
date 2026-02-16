import { GoogleGenAI } from "@google/genai";

// Service to edit devotional images using Gemini 2.5 Flash Image model
export const editDevotionalImage = async (base64Image: string, prompt: string): Promise<string | null> => {
  /* Always initialize with a new instance using process.env.API_KEY directly as per guidelines */
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1] || base64Image,
              mimeType: 'image/png',
            },
          },
          {
            text: `Devotional Edit: ${prompt}. Please maintain the spiritual essence.`,
          },
        ],
      },
    });

    // Iterate through candidates and parts to find the generated image data
    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
  } catch (error) {
    console.error("Error editing image with Gemini:", error);
  }
  return null;
};
