import { GoogleGenAI } from "@google/genai";

// Helper to convert File to Base64
export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url part (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export interface MockupOptions {
  quality?: 'standard' | 'high' | 'ultra';
}

export const generateMockup = async (
  imageFile: File,
  userInstruction: string,
  options: MockupOptions = { quality: 'high' }
): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API Key is missing. Please check your environment configuration.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using the Gemini 2.5 Flash Image model (Nano Banana)
    const model = 'gemini-2.5-flash-image';

    const imagePart = await fileToGenerativePart(imageFile);

    // Determine quality keywords based on options
    const qualityKeywords = options.quality === 'ultra' 
      ? "8k resolution, ultra-sharp details, macro photography textures, ray-traced lighting, cinematic quality"
      : options.quality === 'high'
        ? "4k resolution, highly detailed, sharp focus, professional studio quality"
        : "photorealistic, good lighting, clear details";

    // Construct a strong prompt for the mockup use case
    const basePrompt = "You are a professional product photographer. Create a high-quality, photorealistic product mockup. The product is a physical 4x6 inch photo print of the input image provided.";
    
    const instructionPrompt = userInstruction 
      ? `Scene Description: ${userInstruction}` 
      : "Scene Description: Placed on a clean white surface with soft studio lighting and a slight shadow.";

    const fullPrompt = `
      ${basePrompt}
      ${instructionPrompt}
      
      Technical Requirements:
      - Quality: ${qualityKeywords}
      - Object: Ensure the photo print looks like a physical object with slight thickness and realistic paper texture.
      - Lighting: Realistic shadows and reflections consistent with the scene.
      - Perspective: Physically accurate perspective matching the surface.
      - Content: Do not significantly alter the content of the photo print itself (the person/object in the photo). Focus on presenting it as a physical object (gloss/matte finish) in the described environment.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          imagePart,
          { text: fullPrompt }
        ]
      },
    });

    // Parse response for image
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};