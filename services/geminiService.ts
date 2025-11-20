import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API_KEY not found in environment variables");
      return null;
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const generateShoppingAdvice = async (userQuery: string): Promise<string> => {
  const client = getClient();
  if (!client) return "Désolé, je ne peux pas me connecter au service d'IA pour le moment.";

  try {
    const productContext = PRODUCTS.map(p => `- ${p.title} (${p.price} DH) [Catégorie: ${p.category}]`).join('\n');

    const systemInstruction = `
      Tu es "Jade", l'assistant virtuel expert de la boutique haut de gamme 'JAS' (Jade Agnine Store).
      Ta mission est d'offrir une expérience de shopping premium, d'aider les clients à trouver des produits et de suggérer des idées cadeaux.
      
      Voici la liste actuelle des produits disponibles :
      ${productContext}
      
      Règles :
      1. Adopte un ton professionnel, chic et serviable.
      2. Si un produit n'est pas dans la liste, propose une alternative ou indique poliment que ce n'est pas en stock.
      3. Réponds toujours en Français.
      4. Sois concis mais chaleureux.
      5. Utilise des emojis avec parcimonie pour illustrer tes propos.
    `;

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Je n'ai pas trouvé de réponse correspondante.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Une erreur technique est survenue. Veuillez réessayer dans un instant.";
  }
};