export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // in cm
  weight: number; // in kg
  goalWeight: number; // in kg
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active';
  bmi: number;
  calorieTarget: number;
  waterTarget: number; // in ml, default 2500
  subscriptionStatus: 'free' | 'basic' | 'premium';
  trialStartDate?: string;
  hasSeenDisclaimer: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number; // in g
  carbs: number; // in g
  fat: number; // in g
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  unit: string;
  servingSize: number;
}

export interface MealLog {
  id: string;
  timestamp: string;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  category: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  servings: number;
}

export interface BpReading {
  id: string;
  timestamp: string;
  systolic: number;
  diastolic: number;
  pulse: number;
}

export interface WeightReading {
  id: string;
  timestamp: string;
  weight: number;
}

export interface WaterLog {
  timestamp: string; // YYYY-MM-DD
  amount: number; // in ml
}

export interface Message {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
}

export interface DietPlan {
  id: string;
  name: string;
  description: string;
  breakfast: string[];
  lunch: string[];
  dinner: string[];
  recommendedFoods: string[];
  avoidFoods: string[];
}
