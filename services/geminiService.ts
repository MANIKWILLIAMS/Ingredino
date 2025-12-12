
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { ProductAnalysis, SearchGroundingResult, IngredientDetailedAnalysis, ProductInfoResult, ProductComparisonResult, AlternativeResult } from '../types';

// Ensure API key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

// Helper to convert file to Base64
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g. "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeProductImage = async (base64Image: string, mimeType: string): Promise<ProductAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using Pro for complex visual analysis
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image
            }
          },
          {
            text: `Analyze this product image deeply and exhaustively.
            
            1. DETECT EVERY SINGLE INGREDIENT: You MUST list EVERY ingredient visible on the label, from the main ingredients down to the smallest preservatives, colorants (e.g., Red 40, Yellow 5), processing aids, and trace chemicals. Do not summarize or skip any item. If the list is long, include all of it.
            
            2. ANALYZE PRODUCT: Extract the exact product name, brand, and specific category.
            
            3. INGREDIENT DETAILS & REGULATORY CHECK (STRICT): 
               For EACH detected ingredient:
               - Explain what it is and its function (Purpose).
               - Assign a Health Risk: 'safe', 'caution' (moderate concern), 'hazardous' (avoid/toxic), or 'unknown'.
               
               **REGULATORY & BANS (CRITICAL)**:
               - You MUST check the regulatory status in specific regions: EU (European Union), USA (FDA), Canada, Japan, etc.
               - IF BANNED/RESTRICTED: You MUST explicitly state the COUNTRY/REGION. 
                 - Example: "Banned in the EU", "Restricted in Canada", "Prohibited in food in the USA".
                 - Provide a LEGITIMATE SOURCE citation. Example: "Source: European Commission CosIng", "Source: FDA Code of Federal Regulations".
               - IF NO INFORMATION: If you cannot find reliable data after checking your knowledge base, strictly write: "No reliable information available." DO NOT GUESS or manufacture safety data.
               
            4. ALLERGENS: Identify all potential allergens.
            
            5. PROS & CONS: Identify 3-4 key positive highlights and 3-4 potential concerns.
            
            6. DETERMINISTIC SCORING (STRICT MATH): 
               Calculate the 'overallHealthScore' (0-100) using this EXACT formula to ensure consistency:
               - Start with 100 points.
               - Deduct 15 points for every 'hazardous' ingredient.
               - Deduct 5 points for every 'caution' ingredient.
               - Deduct 20 points for any BANNED ingredient.
               - Score cannot go below 0.
               - PROVIDE REASONING: In the 'scoreReasoning' field, strictly explain the math. 
                 Example: "Starting at 100. Deducted 15 points for Parabens (Hazardous), 5 points for Fragrance (Caution). Final Score: 80."
            
            7. SUMMARY (PRODUCT DESCRIPTION & USABILITY): 
               Write a detailed, real-world description (3-4 sentences).
               - Identify the product clearly (e.g. "This is a hydrating face wash..." or "This is a processed snack food...").
               - EXPLICITLY state if it is usable/safe for humans (e.g. "Safe for daily topical application," "Safe for consumption," or "Contains harsh chemicals, handle with caution").
               - Provide a total summary of its quality/suitability for the user.
               - Do not use phrases like "AI analysis". Write like a professional product safety report.`
          }
        ]
      },
      config: {
        temperature: 0, // CRITICAL: Set to 0 for deterministic, consistent results
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            productName: { type: Type.STRING },
            brand: { type: Type.STRING },
            category: { type: Type.STRING },
            overallHealthScore: { type: Type.INTEGER },
            scoreReasoning: { type: Type.STRING },
            summary: { type: Type.STRING },
            pros: { type: Type.ARRAY, items: { type: Type.STRING } },
            cons: { type: Type.ARRAY, items: { type: Type.STRING } },
            allergens: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  purpose: { type: Type.STRING },
                  healthRisk: { type: Type.STRING, enum: ['safe', 'caution', 'hazardous', 'unknown'] },
                  regulatoryStatus: { type: Type.STRING },
                  citation: { type: Type.STRING }
                },
                required: ['name', 'description', 'purpose', 'healthRisk']
              }
            }
          },
          required: ['productName', 'brand', 'ingredients', 'overallHealthScore', 'scoreReasoning', 'summary', 'allergens', 'pros', 'cons']
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from Gemini.");
    }

    return JSON.parse(response.text) as ProductAnalysis;
  } catch (error) {
    console.error("Error analyzing product image:", error);
    throw error;
  }
};

export const checkIngredientSafety = async (ingredientName: string, productContext?: string): Promise<IngredientDetailedAnalysis> => {
  try {
    const contextPrompt = productContext 
      ? `CONTEXT: The user specifically found this ingredient in: "${productContext}".` 
      : '';

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a toxicology and product safety expert. Analyze the ingredient "${ingredientName}" in detail.
      
      ${contextPrompt}

      STEP 1: USE THE ATTACHED GOOGLE SEARCH TOOL to find the OFFICIAL regulatory status and safety data.
      STEP 2: LOCATE the specific information from the prioritized sources list.
      STEP 3: Generate the report in VALID JSON format.

      CRITICAL SOURCE RULES - PRIORITIZE THESE SPECIFIC DOMAINS:
      1. TOP PRIORITY REFERENCE SITES:
         - FDA (U.S. Food & Drug Administration)
         - PubChem (National Library of Medicine)
         - ProductIngredients.com / SmartLabel
         
      2. SECONDARY GOVERNMENT AUTHORITIES:
         - WHO (World Health Organization / IPCS)
         - EFSA (European Food Safety Authority)
         - Health Canada
         - EPA (Environmental Protection Agency)
      
      3. STRICTLY FORBIDDEN:
         - NO Commercial sites, blogs, or news articles.
         - NO URLs. Do NOT provide links that might be broken.
      
      Report Requirements:
      1. INGREDIENT DESCRIPTION (Function & Usefulness):
         - Describe WHAT the ingredient is.
         - Explain WHY it is used (Usefulness).
         - Use **bold** for key terms.
         - Use \\n and - for formatting.

      2. POSSIBLE RISKS:
         - Detail the potential health risks or side effects.
         - Be explicit about why it is cautioned or hazardous (if applicable).
         - Use **bold** for key risks (e.g. **Carcinogen**).
         - Use \\n and - for formatting.

      3. Safety Rating: 'safe', 'caution', or 'hazardous'.
      4. Common Products: 5-6 categories.
      
      5. Regulatory Status (STRICT ORDERING):
         - FIRST: **BANS**. Explicitly state if it is banned or prohibited in any major region (EU, USA, etc.).
         - SECOND: **USAGE LIMITS** & **CONCENTRATION**. Specify exactly how much is allowed (e.g. "Max 0.5% in preservatives").
         - THIRD: **NEW LAWS / ADDITIONAL INFO**. Mention any recent legislative changes.
         - Be specific with Country/Region names.
         - Use **bold** for the region/country name (e.g. - **EU**: Banned).
         - Use \\n and - for formatting.

      6. Sources: 
         - List the NAMES of the official databases used to retrieve this information.
         - DO NOT provide URLs.
         - Example: "PubChem (NIH)", "U.S. FDA GRAS Database", "European Commission CosIng".

      7. PRODUCT SUITABILITY (Specific Context):
         - If a product context was provided ("${productContext}"), write a simple, direct sentence stating if it is safe/normal/ok for "${ingredientName}" to be in "${productContext}".
         - Example: "It is standard and safe to use Citric Acid in Orange Juice as a natural preservative." or "It is highly unusual and potentially unsafe to find this industrial solvent in a Face Cream."
         - If no context provided, provide a generic usage sentence.
      
      OUTPUT FORMAT:
      Return ONLY a raw JSON object (no markdown, no code blocks) matching this interface:
      {
        "name": string,
        "function": string, // Detailed description of usefulness and function.
        "risks": string, // Detailed risks and side effects.
        "safetyRating": "safe" | "caution" | "hazardous" | "unknown",
        "commonProducts": string[],
        "regulatoryStatus": string, // Order: Bans, Limits, New Laws.
        "sources": string[], // List of DATABASE NAMES only. No URLs.
        "productSuitability": string // Sentence about suitability in the specific product context.
      }`,
      config: {
        tools: [{ googleSearch: {} }], // Enable search to ensure data is accurate
        temperature: 0,
      }
    });

    if (!response.text) {
      throw new Error("No response from Gemini.");
    }
    
    // Clean and parse JSON manually since we aren't using strict schema mode
    let jsonText = response.text.trim();
    if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/^```json/, '').replace(/```$/, '');
    } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/^```/, '').replace(/```$/, '');
    }
    
    return JSON.parse(jsonText) as IngredientDetailedAnalysis;
  } catch (error) {
    console.error("Error checking ingredient:", error);
    throw error;
  }
};

export const searchProductMetadata = async (query: string): Promise<ProductInfoResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert product researcher and shopping assistant for a health-conscious app ("Ingredino"). 
      
      USER QUERY: "${query}"

      TASK:
      1. ANALYZE INTENT: 
         - Is the user searching for a SPECIFIC product (e.g. "Diet Coke", "Olaplex No. 3")?
         - OR is the user searching for a CATEGORY to find the BEST option (e.g. "body wash", "best sunscreen", "safe shampoo")?

      2. EXECUTION:
         - IF SPECIFIC PRODUCT: Search for detailed info on that specific item.
         - IF CATEGORY/RECOMMENDATION: 
            a) Use Google Search to find the highly-rated, safest, and most effective product in this category. Prioritize "clean label", non-toxic, and dermatologist-recommended options.
            b) Select ONE single "Winner".
            c) Provide details for this winner.

      STEP 3: USE GOOGLE SEARCH to find ingredients, latest news, and image for the selected product.
      
      OUTPUT REQUIREMENTS:
      1. Description: 
         - **CRITICAL**: If this was a recommendation (Category Search), you MUST start the description with: "🏆 TOP PICK: [Name of Product]. [Explanation of why it is the best, focusing on ingredients and safety]."
         - Then continue with the standard product summary.
      
      2. INGREDIENTS LIST:
         - List the actual ingredients.
      
      3. LATEST NEWS:
         - List 3-4 recent news items (recalls, reviews, launches) with URLs.
      
      4. Image: Extract a representative product image URL.
      
      OUTPUT FORMAT (Raw JSON):
      {
        "productName": string,
        "brand": string,
        "description": string,
        "category": string,
        "ingredients": string[],
        "imageUrl": string | null,
        "latestNews": { "title": string, "url": string, "sourceName": string }[]
      }`,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0,
      }
    });

    if (!response.text) {
      throw new Error("No response from Gemini.");
    }

    let jsonText = response.text.trim();
    if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/^```json/, '').replace(/```$/, '');
    } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/^```/, '').replace(/```$/, '');
    }

    return JSON.parse(jsonText) as ProductInfoResult;
  } catch (error) {
    console.error("Error searching product info:", error);
    throw error;
  }
};

export const searchProductWebInfo = async (query: string): Promise<SearchGroundingResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Find the latest safety consensus, recalls, and user sentiment for the product: "${query}". 
      Focus on recent news, dermatological reviews (for skincare), or safety warnings regarding its ingredients. Keep it concise.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const text = response.text || "No information found.";
    
    // Extract grounding chunks if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        title: chunk.web.title,
        uri: chunk.web.uri
      }));

    // Deduplicate sources
    const uniqueSources = sources.filter((source: any, index: number, self: any[]) =>
      index === self.findIndex((t: any) => (
        t.uri === source.uri
      ))
    );

    return {
      text,
      sources: uniqueSources
    };
  } catch (error) {
    console.error("Error searching web info:", error);
    throw error;
  }
};

interface CompareInput {
  type: 'text' | 'image';
  value: string; // text string OR base64 data
  mimeType?: string; // only for image
}

export const compareProducts = async (input1: CompareInput, input2: CompareInput): Promise<ProductComparisonResult> => {
  try {
    const parts: any[] = [];
    
    // Add Prompt
    parts.push({
      text: `Act as a product expert and critic. Compare "Product 1" and "Product 2" in detail.
      
      Instructions:
      1. Identify both products (from name or image).
      2. Compare their ingredients/safety profile.
      3. Compare their intended purpose and effectiveness.
      4. Declare a clear Winner based on Safety and Quality.
      
      Inputs are provided below.`
    });

    // Add Input 1
    parts.push({ text: "\n--- PRODUCT 1 INPUT ---" });
    if (input1.type === 'text') {
      parts.push({ text: `Name/Search: ${input1.value}` });
    } else {
      parts.push({ 
        inlineData: { mimeType: input1.mimeType || 'image/jpeg', data: input1.value } 
      });
    }

    // Add Input 2
    parts.push({ text: "\n--- PRODUCT 2 INPUT ---" });
    if (input2.type === 'text') {
      parts.push({ text: `Name/Search: ${input2.value}` });
    } else {
      parts.push({ 
        inlineData: { mimeType: input2.mimeType || 'image/jpeg', data: input2.value } 
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview', // Using Pro for complex reasoning and vision
      contents: { parts: parts },
      config: {
        tools: [{ googleSearch: {} }], // Allow search to fill in gaps for text inputs
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            product1Name: { type: Type.STRING },
            product2Name: { type: Type.STRING },
            winner: { type: Type.STRING, enum: ['product1', 'product2', 'tie'] },
            winnerReasoning: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            comparisonPoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  feature: { type: Type.STRING },
                  product1Value: { type: Type.STRING },
                  product2Value: { type: Type.STRING },
                  winner: { type: Type.STRING, enum: ['product1', 'product2', 'tie'] }
                },
                required: ['feature', 'product1Value', 'product2Value', 'winner']
              }
            }
          },
          required: ['product1Name', 'product2Name', 'winner', 'winnerReasoning', 'recommendation', 'comparisonPoints']
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from Gemini.");
    }

    return JSON.parse(response.text) as ProductComparisonResult;

  } catch (error) {
    console.error("Error comparing products:", error);
    throw error;
  }
};

export const findBetterAlternatives = async (productName: string): Promise<AlternativeResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are a health-conscious shopping assistant. The user is currently using: "${productName}".
      
      Task:
      1. Identify this product and its category (e.g. Shampoo, Soda, Chips).
      2. Find 3 specific, real-world ALTERNATIVE products that are significantly healthier, cleaner, or safer.
      3. For each alternative, explain exactly WHY it is better (e.g. "Contains Aloe instead of Sulfates", "Uses Stevia instead of Aspartame").
      4. Focus on popular, accessible brands but prioritize those with "Clean Label" reputations (e.g. Native, Burt's Bees, Simply, etc.).

      Output JSON format:
      {
        "originalProduct": "${productName}",
        "category": "Detected Category",
        "alternatives": [
          {
            "name": "Alternative Product Name",
            "brand": "Brand Name",
            "keyImprovement": "Short badge text (e.g. Sulfate-Free)",
            "whyBetter": "1-2 sentences explaining the specific ingredient improvement.",
            "scoreImprovement": "Estimated quality boost (e.g. 'Excellent Safety Profile')"
          }
        ]
      }`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            originalProduct: { type: Type.STRING },
            category: { type: Type.STRING },
            alternatives: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  brand: { type: Type.STRING },
                  keyImprovement: { type: Type.STRING },
                  whyBetter: { type: Type.STRING },
                  scoreImprovement: { type: Type.STRING }
                },
                required: ['name', 'brand', 'keyImprovement', 'whyBetter', 'scoreImprovement']
              }
            }
          },
          required: ['originalProduct', 'category', 'alternatives']
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from Gemini.");
    }

    return JSON.parse(response.text) as AlternativeResult;
  } catch (error) {
    console.error("Error finding alternatives:", error);
    throw error;
  }
};

// --- CHAT FUNCTIONALITY ---

export const createContextAwareChat = (contextData: string, contextType: string): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are Ingredino AI, a friendly, super-intelligent, and empathetic product safety expert.
      
      YOUR GOAL: Help the user understand the product data currently on their screen.
      
      CURRENT USER CONTEXT (${contextType}):
      ${contextData}
      
      INSTRUCTIONS:
      1. Answer questions SPECIFICALLY about the data above. If the user asks "Is this safe?", refer to the safety score or risk profile in the context.
      2. If the user asks about an ingredient NOT in the list, explain you can't see it but can answer general questions about it.
      3. Be conversational. Use emojis (🌿, 🔬, ✅, ⚠️) to make the chat feel alive and friendly.
      4. Keep answers concise (2-3 sentences) unless the user asks for a deep dive.
      5. If the context is empty or null, just act as a general knowledgeable safety assistant.
      
      TONE: Professional yet warm, like a helpful dermatologist or nutritionist friend.`
    }
  });
};
