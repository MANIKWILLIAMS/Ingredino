
export interface Ingredient {
  name: string;
  description: string;
  healthRisk: 'safe' | 'caution' | 'hazardous' | 'unknown';
  purpose: string;
  regulatoryStatus?: string; // e.g., "Banned in EU", "Restricted usage"
  citation?: string; // e.g., "Source: FDA / EFSA"
}

export interface ProductAnalysis {
  productName: string;
  brand: string;
  category: string;
  ingredients: Ingredient[];
  allergens: string[];
  overallHealthScore: number; // 0 to 100
  scoreReasoning: string; // Explanation of how the score was calculated
  summary: string;
  pros: string[];
  cons: string[];
}

export interface IngredientDetailedAnalysis {
  name: string;
  function: string; // Usefulness and why it is used
  risks: string;    // Possible risks and side effects
  safetyRating: 'safe' | 'caution' | 'hazardous' | 'unknown';
  commonProducts: string[];
  regulatoryStatus: string; // Ordered: Bans then Restrictions
  sources: string[]; // Names of the databases only (no URLs)
  productSuitability?: string; // Sentence about if it's ok in the specific product
}

export interface ProductNewsItem {
  title: string;
  url: string;
  sourceName: string;
}

export interface ProductInfoResult {
  productName: string;
  brand: string;
  description: string;
  category: string;
  ingredients: string[]; // Full list of ingredients
  imageUrl?: string; // URL found via search
  latestNews: ProductNewsItem[]; // List of news with links
}

export interface ComparisonPoint {
  feature: string;
  product1Value: string;
  product2Value: string;
  winner: 'product1' | 'product2' | 'tie';
}

export interface ProductComparisonResult {
  product1Name: string;
  product2Name: string;
  winner: 'product1' | 'product2' | 'tie';
  winnerReasoning: string;
  recommendation: string;
  comparisonPoints: ComparisonPoint[];
}

export interface ProductAlternative {
  name: string;
  brand: string;
  keyImprovement: string; // e.g. "Sulfate-Free", "No Artificial Dyes"
  whyBetter: string; // Detailed reason
  scoreImprovement: string; // e.g. "High Safety Profile"
}

export interface AlternativeResult {
  originalProduct: string;
  category: string;
  alternatives: ProductAlternative[];
}

export interface SearchGroundingSource {
  title: string;
  uri: string;
}

export interface SearchGroundingResult {
  text: string;
  sources: SearchGroundingSource[];
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING_IMAGE = 'ANALYZING_IMAGE',
  ANALYSIS_COMPLETE = 'ANALYSIS_COMPLETE',
  SEARCHING_WEB = 'SEARCHING_WEB',
  ERROR = 'ERROR'
}
