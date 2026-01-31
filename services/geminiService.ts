import { GoogleGenAI, Type } from "@google/genai";

// Per guidelines, initialize directly, assuming process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDescription = async (productName: string, institution: string, keywords: string): Promise<string> => {
  try {
    const prompt = `Generate a compelling description for a financial product listing, similar to a job posting.
    The product is a "${productName}" from "${institution}".
    Key features or keywords to include are: "${keywords}".
    The description should be concise (around 40-60 words), persuasive, and professional.
    Do not use markdown, special formatting, or quotation marks. Return only the plain text description.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;

  } catch (error) {
    console.error("Error generating description with Gemini:", error);
    return "Failed to generate description due to an API error. Please try again or write one manually.";
  }
};

export const generateKeyFeatures = async (description: string): Promise<string[]> => {
  try {
    const prompt = `Based on the following financial product description, extract or generate a list of 3-4 key features or benefits.
    Description: "${description}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            features: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: 'A key feature of the financial product.'
              }
            }
          },
          required: ['features']
        }
      },
    });

    const jsonStr = response.text.trim();
    const result = JSON.parse(jsonStr);

    return result.features || [];

  } catch (error) {
    console.error("Error generating key features with Gemini:", error);
    // Return a fallback array in case of an error
    return ["Competitive rates", "Flexible terms", "Easy application process"];
  }
};
