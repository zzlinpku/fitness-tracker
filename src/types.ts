// 运动相关类型
export interface ExerciseSet {
  id: string;
  reps: number;    // 次数
  weight: number;  // 重量(kg)
}

export interface Exercise {
  id: string;
  name: string;
  sets: ExerciseSet[];
  note?: string;
}

export interface ExerciseRecord {
  id: string;
  date: string; // YYYY-MM-DD
  exercises: Exercise[];
  duration?: number; // 运动时长(分钟)
}

// 饮食相关类型
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface FoodItem {
  id: string;
  name: string;
  calories: number;   // 热量(kcal)
  protein?: number;   // 蛋白质(g)
  carbs?: number;     // 碳水(g)
  fat?: number;       // 脂肪(g)
  amount: number;     // 份量
  unit: string;       // 单位(克/份/碗/个)
}

export interface Meal {
  id: string;
  type: MealType;
  foods: FoodItem[];
}

export interface DietRecord {
  id: string;
  date: string; // YYYY-MM-DD
  meals: Meal[];
}

// 食物数据库条目
export interface FoodDBEntry {
  name: string;
  calories: number;  // 每100g/份的热量
  protein: number;
  carbs: number;
  fat: number;
  unit: string;
  category: string;
  aliases?: string[];
}

// 应用状态
export type TabType = 'dashboard' | 'exercise' | 'diet' | 'recognition';

// 统计信息
export interface DailyStats {
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  exerciseCount: number;
  totalSets: number;
}
