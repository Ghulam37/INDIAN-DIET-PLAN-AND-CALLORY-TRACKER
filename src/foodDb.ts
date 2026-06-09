import { FoodItem } from './types.ts';

export const INDIAN_FOOD_DATABASE: FoodItem[] = [
  // BREAKFAST
  { id: 'b1', name: 'Idli', calories: 60, protein: 2, carbs: 12, fat: 0.1, category: 'breakfast', unit: 'piece', servingSize: 1 },
  { id: 'b2', name: 'Masala Dosa', calories: 250, protein: 4.5, carbs: 40, fat: 8, category: 'breakfast', unit: 'piece', servingSize: 1 },
  { id: 'b3', name: 'Rava Upma', calories: 180, protein: 4, carbs: 32, fat: 3.5, category: 'breakfast', unit: 'bowl', servingSize: 1 },
  { id: 'b4', name: 'Kanda Poha', calories: 220, protein: 3.5, carbs: 38, fat: 5, category: 'breakfast', unit: 'bowl', servingSize: 1 },
  { id: 'b5', name: 'Paneer Paratha', calories: 290, protein: 9.5, carbs: 35, fat: 12, category: 'breakfast', unit: 'piece', servingSize: 1 },
  { id: 'b6', name: 'Boiled Egg', calories: 78, protein: 6.3, carbs: 0.6, fat: 5.3, category: 'breakfast', unit: 'egg', servingSize: 1 },
  { id: 'b7', name: 'Oatmeal with Milk', calories: 240, protein: 8, carbs: 40, fat: 4.5, category: 'breakfast', unit: 'bowl', servingSize: 1 },
  { id: 'b8', name: 'Mixed Fruit Salad', calories: 90, protein: 1.2, carbs: 22, fat: 0.3, category: 'breakfast', unit: 'cup', servingSize: 1 },
  { id: 'b9', name: 'Green Tea (No Sugar)', calories: 2, protein: 0.1, carbs: 0.2, fat: 0, category: 'breakfast', unit: 'cup', servingSize: 1 },
  
  // LUNCH
  { id: 'l1', name: 'Brown Rice', calories: 111, protein: 2.6, carbs: 23, fat: 0.9, category: 'lunch', unit: '100g cooked', servingSize: 1 },
  { id: 'l2', name: 'White Basmati Rice', calories: 130, protein: 2.7, carbs: 28, fat: 0.3, category: 'lunch', unit: '100g cooked', servingSize: 1 },
  { id: 'l3', name: 'Yellow Moong Dal', calories: 120, protein: 7, carbs: 20, fat: 1.5, category: 'lunch', unit: 'cup', servingSize: 1 },
  { id: 'l4', name: 'Chicken Curry', calories: 240, protein: 18, carbs: 6, fat: 15, category: 'lunch', unit: 'cup', servingSize: 1 },
  { id: 'l5', name: 'Fish Curry', calories: 210, protein: 16, carbs: 4, fat: 12, category: 'lunch', unit: 'cup', servingSize: 1 },
  { id: 'l6', name: 'Whole Wheat Chapati', calories: 85, protein: 3, carbs: 18, fat: 0.5, category: 'lunch', unit: 'piece', servingSize: 1 },
  { id: 'l7', name: 'Cucumber Tomato Salad', calories: 35, protein: 1, carbs: 8, fat: 0.2, category: 'lunch', unit: 'plate', servingSize: 1 },
  { id: 'l8', name: 'Mixed Vegetable Sabzi', calories: 110, protein: 2.5, carbs: 16, fat: 4.5, category: 'lunch', unit: 'cup', servingSize: 1 },
  { id: 'l9', name: 'Plain Greek Yogurt / Curd', calories: 80, protein: 6, carbs: 4, fat: 3, category: 'lunch', unit: 'cup', servingSize: 1 },
  
  // DINNER
  { id: 'd1', name: 'Paneer Bhurji', calories: 270, protein: 14, carbs: 8, fat: 20, category: 'dinner', unit: 'cup', servingSize: 1 },
  { id: 'd2', name: 'Tandoori Grilled Chicken', calories: 220, protein: 26, carbs: 3, fat: 10, category: 'dinner', unit: '150g', servingSize: 1 },
  { id: 'd3', name: 'Moong Dal Khichdi', calories: 215, protein: 7.2, carbs: 38, fat: 3.2, category: 'dinner', unit: 'bowl', servingSize: 1 },
  { id: 'd4', name: 'Boiled Chana Salad', calories: 150, protein: 6, carbs: 24, fat: 2.5, category: 'dinner', unit: 'cup', servingSize: 1 },
  { id: 'd5', name: 'Palak Paneer', calories: 190, protein: 9, carbs: 8, fat: 14, category: 'dinner', unit: 'cup', servingSize: 1 },
  { id: 'd6', name: 'Soya Chunks Curry', calories: 180, protein: 15, carbs: 12, fat: 6, category: 'dinner', unit: 'cup', servingSize: 1 },
  { id: 'd7', name: 'Clear Vegetable Soup', calories: 60, protein: 1.5, carbs: 11, fat: 0.5, category: 'dinner', unit: 'bowl', servingSize: 1 },
  
  // SNACKS
  { id: 's1', name: 'Roasted Makhana (Foxnuts)', calories: 90, protein: 2, carbs: 16, fat: 2, category: 'snack', unit: 'cup', servingSize: 1 },
  { id: 's2', name: 'Raw Almonds', calories: 160, protein: 6, carbs: 6, fat: 14, category: 'snack', unit: 'handful (28g)', servingSize: 1 },
  { id: 's3', name: 'Roasted Chana', calories: 120, protein: 7, carbs: 19, fat: 1.8, category: 'snack', unit: 'cup', servingSize: 1 },
  { id: 's4', name: 'Apple slice with Peanut Butter', calories: 180, protein: 4.5, carbs: 18, fat: 10, category: 'snack', unit: 'serving', servingSize: 1 }
];

export const FOOD_CATEGORY_IMAGES = {
  breakfast: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60',
  lunch: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=60',
  dinner: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=60',
  snack: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&auto=format&fit=crop&q=60'
};

export const FOOD_ITEM_IMAGES: Record<string, string> = {
  'Idli': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=60',
  'Masala Dosa': 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=60',
  'Rava Upma': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=60',
  'Kanda Poha': 'https://images.unsplash.com/photo-1601050690597-df056fb49785?w=600&auto=format&fit=crop&q=60',
  'Oatmeal with Milk': 'https://images.unsplash.com/photo-1517881917430-e70dfb3610aa?w=600&auto=format&fit=crop&q=60',
  'Salad Bowl': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=60',
  'Cucumber Tomato Salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=60',
  'Mixed Fruit Salad': 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&auto=format&fit=crop&q=60',
  'Brown Rice': 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=60',
  'Banana': 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=60',
  'Spinach / Palak': 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=60',
  'Broccoli': 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=60',
  'Plain Greek Yogurt / Curd': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=60',
  'Yellow Moong Dal': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=60',
  'Chicken Curry': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=60'
};
