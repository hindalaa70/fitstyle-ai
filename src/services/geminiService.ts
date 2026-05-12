import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface BodyAnalysis {
  height: string;
  weight: string;
  skinTone: string;
  bodyType: string;
  details: string;
  faceFeatures: string;
}

export async function analyzePersonImage(base64Image: string): Promise<BodyAnalysis> {
  const maxRetries = 2;
  let lastError: any;

  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              {
                text: `Analyze the person in this image for fashion and fit purposes. 
                Identify:
                1. Estimated height (e.g., Petite, Average, Tall).
                2. Estimated body measurements proportions (curvy, athletic, slender, etc.).
                3. Skin tone (warm, cool, neutral, deep, fair, etc.).
                4. Body type (hourglass, pear, rectangle, etc.).
                5. Key facial and physical features to preserve in an avatar.
                
                Return the result in JSON format.`
              },
              {
                inlineData: {
                  data: base64Image,
                  mimeType: "image/jpeg"
                }
              }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              height: { type: Type.STRING },
              weight: { type: Type.STRING, description: "Build/weight category" },
              skinTone: { type: Type.STRING },
              bodyType: { type: Type.STRING },
              details: { type: Type.STRING, description: "General aesthetic details" },
              faceFeatures: { type: Type.STRING, description: "Notable features" }
            },
            required: ["height", "weight", "skinTone", "bodyType", "details", "faceFeatures"]
          }
        }
      });

      return JSON.parse(response.text || '{}');
    } catch (error: any) {
      lastError = error;
      if (error?.message?.toLowerCase().includes('429') || error?.message?.toLowerCase().includes('quota') || error?.message?.includes('EXHAUSTED')) {
        if (i < maxRetries - 1) {
          await new Promise(r => setTimeout(r, 1000 * (i + 1)));
          continue;
        }
        throw new Error('QUOTA_LIMIT_EXHAUSTED');
      }
      throw error;
    }
  }
  throw lastError;
}

export async function generateAvatarImage(base64Image: string, analysis: BodyAnalysis): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: "image/jpeg",
            },
          },
          {
            text: `Create a professional 3D DIGITAL TWIN / FASHION AVATAR model of the EXACT person in this photo. 
            IDENTITY PRESERVATION IS THE HIGHEST PRIORITY: The face must be a 1:1 match in features, eye color, and hair.
            STYLE: Clean high-end 3D character (polished skin, realistic fashion rendering).
            BODY: Match her ${analysis.bodyType} body shape and ${analysis.height} height exactly.
            POSE: Precise A-pose (fashion mannequin style) for clothing simulation.
            BACKGROUND: MUST BE A SOLID, PURE DIGITAL STUDIO GREY. NO REAL-WORLD OBJECTS OR SHADOWS.
            CLOTHING: Minimalist tight-fitting white base layer.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("Failed to generate avatar image");
  } catch (error: any) {
    if (error?.message?.toLowerCase().includes('429') || error?.message?.toLowerCase().includes('quota') || error?.message?.includes('EXHAUSTED')) {
      throw new Error('QUOTA_LIMIT_EXHAUSTED');
    }
    throw error;
  }
}

export async function generateTryOnImage(base64Original: string, base64Avatar: string, clothingDescription: string, analysis: BodyAnalysis): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Original,
              mimeType: "image/jpeg",
            },
          },
          {
            inlineData: {
              data: base64Avatar,
              mimeType: "image/png",
            },
          },
          {
            text: `3D VIRTUAL CLOTHING TRY-ON: 
            1. Take the face identity from the first person. 
            2. Apply to the 3D model body from the second image.
            3. DRESS HER IN: ${clothingDescription}. 
            
            CRITICAL: 
            - The clothing must perfectly fit her ${analysis.bodyType} frame.
            - COLOR: Use the exact colors described.
            - BACKGROUND: Maintain a clean, solid digital studio background. No real backgrounds.
            - RENDER: High-fidelity 3D clothing simulation.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("Failed to dress avatar");
  } catch (error: any) {
    if (error?.message?.toLowerCase().includes('429') || error?.message?.toLowerCase().includes('quota') || error?.message?.includes('EXHAUSTED')) {
      throw new Error('QUOTA_LIMIT_EXHAUSTED');
    }
    throw error;
  }
}

export async function analyzeProductImage(base64Image: string) {
  const maxRetries = 2;
  let lastError: any;

  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              {
                text: `Analyze this clothing item for a luxury fashion catalog. 
                Extract:
                1. Product Name (creative, high-end).
                2. Category (dress, coat, bag, shoe, etc.).
                3. Description (detailed, focusing on fabric and silhouette).
                4. Estimated Price (in USD, luxury range).
                5. Fabric type.
                6. Recommended occasion.
                
                Return the result in JSON format.`
              },
              {
                inlineData: {
                  data: base64Image,
                  mimeType: "image/jpeg"
                }
              }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.STRING },
              fabric: { type: Type.STRING },
              occasion: { type: Type.STRING }
            },
            required: ["name", "category", "description", "price", "fabric", "occasion"]
          }
        }
      });

      return JSON.parse(response.text || '{}');
    } catch (error: any) {
      lastError = error;
      if (error?.message?.toLowerCase().includes('429') || error?.message?.toLowerCase().includes('quota') || error?.message?.includes('EXHAUSTED')) {
        if (i < maxRetries - 1) {
          await new Promise(r => setTimeout(r, 1000 * (i + 1)));
          continue;
        }
        throw new Error('QUOTA_LIMIT_EXHAUSTED');
      }
      throw error;
    }
  }
  throw lastError;
}

export async function recommendOutfits(analysis: BodyAnalysis, occasion: string) {
  const maxRetries = 2;
  let lastError: any;

  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Based on a ${analysis.bodyType} body type with ${analysis.skinTone} skin tone, 
        recommend 3 outfit styles for a ${occasion} occasion. 
        Return as a JSON list of objects with name, description, and colorPalette.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          }
        }
      });

      return JSON.parse(response.text || '[]');
    } catch (error: any) {
      lastError = error;
      if (error?.message?.toLowerCase().includes('429') || error?.message?.toLowerCase().includes('quota') || error?.message?.includes('EXHAUSTED')) {
        if (i < maxRetries - 1) {
          await new Promise(r => setTimeout(r, 1000 * (i + 1)));
          continue;
        }
        throw new Error('QUOTA_LIMIT_EXHAUSTED');
      }
      throw error;
    }
  }
  throw lastError;
}