import { GoogleGenAI } from "@google/genai";
import { CalculationResult, Ingredient, ExtraCost } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAiAdvice = async (
  ingredients: Ingredient[],
  extras: ExtraCost[],
  result: CalculationResult
): Promise<string> => {
  try {
    const ingredientsList = ingredients
      .map((i) => `- ${i.name}: R$ ${i.cost.toFixed(2)}`)
      .join("\n");
    
    const extrasList = extras
      .map((e) => `- ${e.name}: R$ ${e.cost.toFixed(2)}`)
      .join("\n");

    const prompt = `
      Você é um especialista simpático em vendas de doces caseiros no Brasil, ajudando uma pessoa idosa.
      Analise esta receita de Geladinho (Sacolé/Dindin):

      **Ingredientes:**
      ${ingredientsList}

      **Custos Extras (embalagem, etc):**
      ${extrasList}

      **Resultados:**
      - Custo Total da Receita: R$ ${result.totalCost.toFixed(2)}
      - Rendimento: ${result.yieldCount} unidades
      - Custo por Unidade: R$ ${result.costPerUnit.toFixed(2)}
      - Preço de Venda Sugerido: R$ ${result.suggestedPrice.toFixed(2)} (Lucro de ${result.profitMargin}%)

      Por favor, dê 3 conselhos curtos, diretos e encorajadores sobre:
      1. Se o preço está competitivo.
      2. Uma dica para vender mais.
      3. Uma sugestão de sabor ou variação baseada nos ingredientes.

      Use linguagem muito simples, carinhosa e fácil de ler. Evite termos técnicos complexos. Use emojis.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Low latency preferred for UI feedback
      }
    });

    return response.text || "Não consegui gerar conselhos no momento. Tente novamente mais tarde.";
  } catch (error) {
    console.error("Erro ao consultar Gemini:", error);
    return "Ops! Tive um probleminha para pensar nos conselhos. Verifique sua conexão.";
  }
};

export const getRecipeSuggestion = async (flavor: string): Promise<string> => {
  try {
    const prompt = `
      Me dê uma receita simples e econômica de Geladinho (Sacolé) sabor ${flavor}.
      A receita deve ser fácil de ler para idosos.
      Liste os ingredientes e o modo de preparo passo a passo.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Receita não encontrada.";
  } catch (error) {
    return "Erro ao buscar receita.";
  }
};