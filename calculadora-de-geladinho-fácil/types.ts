export interface Ingredient {
  id: string;
  name: string;
  cost: number;
}

export interface ExtraCost {
  id: string;
  name: string;
  cost: number;
}

export interface CalculationResult {
  totalCost: number;
  yieldCount: number;
  costPerUnit: number;
  suggestedPrice: number;
  profitPerUnit: number;
  profitMargin: number;
}

export enum AppStep {
  INGREDIENTS = 0,
  EXTRAS = 1,
  YIELD = 2,
  RESULTS = 3,
  AI_ADVICE = 4
}