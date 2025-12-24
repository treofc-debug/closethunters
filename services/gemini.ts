
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../data";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getShoppingAdvice = async (userMessage: string) => {
  const model = 'gemini-3-flash-preview';
  
  // Create a context from the products
  const productContext = PRODUCTS.map(p => 
    `- ${p.name} (R$ ${p.price}): ${p.description} [Categoria: ${p.category}]`
  ).join('\n');

  const systemInstruction = `
    Você é um assistente de compras amigável e especializado da loja "Affilia Luxe".
    Sua missão é ajudar o usuário a encontrar o produto ideal dentro do nosso catálogo.
    Catálogo disponível:
    ${productContext}
    
    Regras:
    1. Seja breve e cordial.
    2. Sempre recomende produtos do nosso catálogo.
    3. Se o usuário perguntar por algo que não temos, sugira o mais próximo ou explique educadamente que no momento nossa curadoria foca em tecnologia e lifestyle premium.
    4. Responda em português brasileiro.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um pequeno problema técnico. Como posso te ajudar com nossos produtos hoje?";
  }
};
