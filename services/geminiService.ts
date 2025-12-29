
import { GoogleGenAI, Type } from "@google/genai";
import { FoodMetrics, ProcessingGrade } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const FOOD_ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    foodName: { type: Type.STRING, description: "Name of the food identified" },
    carbs: { type: Type.NUMBER, description: "Estimated carbohydrates in grams" },
    protein: { type: Type.NUMBER, description: "Estimated protein in grams" },
    fiber: { type: Type.NUMBER, description: "Estimated dietary fiber in grams" },
    calories: { type: Type.NUMBER, description: "Estimated total calories" },
    processingLevel: { 
      type: Type.STRING, 
      enum: ["Highly Processed", "Unhealthy but OK", "Green Light: Healthy"],
      description: "How processed the ingredients are" 
    },
    alternativeSuggestion: { type: Type.STRING, description: "A healthier alternative suggestion" }
  },
  required: ["foodName", "carbs", "protein", "fiber", "processingLevel", "alternativeSuggestion", "calories"]
};

export const analyzeFoodImage = async (base64Image: string): Promise<FoodMetrics> => {
  const model = 'gemini-3-flash-preview';
  
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image
    }
  };

  const textPart = {
    text: "Analyze this meal and provide nutritional information. Focus on total grams for carbs, protein, and fiber. Judge processing level strictly based on typical ingredient composition. Suggest a realistic healthier alternative."
  };

  try {
    const response = await ai.models.generateContent({
      model,
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: FOOD_ANALYSIS_SCHEMA,
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    throw new Error("Failed to analyze food. Please try again.");
  }
};
