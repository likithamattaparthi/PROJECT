
export interface UserPreferences {
  styleType: string;
  bodyType: string;
  gender: string;
  colorPalette: string[];
  vibe: string;
}

export interface OutfitRecommendation {
  title: string;
  description: string;
  items: string[];
  stylingTips: string[];
  occasion: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  imageUrl?: string;
}

export interface AnalysisResult {
  detectedItems: string[];
  feedback: string;
  suggestions: string[];
}
