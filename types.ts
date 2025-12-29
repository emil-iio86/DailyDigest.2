
export type ProcessingGrade = 'Highly Processed' | 'Unhealthy but OK' | 'Green Light: Healthy';

export interface FoodMetrics {
  carbs: number;
  protein: number;
  fiber: number;
  processingLevel: ProcessingGrade;
  alternativeSuggestion: string;
  calories: number;
  foodName: string;
}

export interface FoodEntry extends FoodMetrics {
  id: string;
  timestamp: number;
  image?: string;
}

export interface UserProfile {
  age: number;
  weight: number;
  name: string;
}

export interface DailyReport {
  date: string;
  totalCarbs: number;
  totalProtein: number;
  totalFiber: number;
  processingSummary: Record<ProcessingGrade, number>;
  entries: FoodEntry[];
}
