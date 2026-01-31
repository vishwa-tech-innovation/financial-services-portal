import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCardBackground = async (productName: string): Promise<string> => {
    try {
        const prompt = `Generate a visually appealing, abstract, professional, and modern background image for a credit card named "${productName}". Use elegant flowing lines, subtle gradients, and a sophisticated color palette. Avoid any text or recognizable objects. Focus on a premium and secure aesthetic.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        
        // Fallback if no image is generated
        return '';

    } catch (error) {
        console.error("Error generating card background with Gemini:", error);
        return ''; // Return empty string on error to use a default background
    }
};
