export interface UserFormData {
  name: string;
  dob: string; // "YYYY-MM-DD"
  age: number; // calculated internally
  gender: string;
  
  // Height options
  heightUnit: 'cm' | 'ft-in';
  heightCm: number; // always kept in cm for metabolic calculations
  heightFt?: number;
  heightIn?: number;
  
  // Weight options
  weightUnit: 'kg' | 'lb';
  currentWeightVal: number; // original value in selected unit
  targetWeightVal: number; // original value in selected unit
  currentWeight: number; // weight in kg for calculations
  targetWeight: number; // weight in kg for calculations
  
  preferredWorkoutStyle: 'Weight Training' | 'Cardio' | 'Aerobics' | 'HIIT' | 'Yoga' | 'Pilates' | 'Walking' | 'Home Workout' | 'Gym Workout' | 'Mixed Training';
  fitnessGoal: 'Lose Weight' | 'Build Muscle' | 'Stay Healthy' | 'Improve Fitness';
  activityLevel: 'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active';
  healthConditions: string[];
  photos: {
    front?: string;
    side?: string;
    back?: string;
  };
}

export interface MealPlanItem {
  name: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DayMealPlan {
  day: string;
  breakfast: MealPlanItem;
  morningSnack: MealPlanItem;
  lunch: MealPlanItem;
  afternoonSnack: MealPlanItem;
  dinner: MealPlanItem;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  videoYtId: string; // Real YouTube Video ID
  defaultSets: number;
  defaultReps: string;
  duration: string;
  estimatedCaloriesBurned: number;
  muscleGroups: string[];
  difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  restTime: string;
  safetyTips: string[];
}

export interface WorkoutDay {
  day: string;
  activity: string;
  details: string;
  type: 'workout' | 'cardio' | 'rest';
  workoutType: string; // Style of workout (e.g., Weight Training)
  exercises: Exercise[];
  duration: string; // e.g. "45 mins"
  estimatedCaloriesBurned: number;
  muscleGroups: string[];
  difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  restTime: string;
  safetyTips: string[];
}

export interface PersonalizedPlan {
  bmr: number;
  dailyCalories: number;
  waterGoalLiters: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
  workoutSchedule: WorkoutDay[];
  mealPlan: DayMealPlan[];
  nutritionTips: string[];
  motivationalMessage: string;
}

export interface SetLog {
  weight: string; // e.g. "Bodyweight" or "10"
  reps: string;   // e.g. "12"
}

export interface ExerciseLog {
  exerciseId: string;
  exerciseName: string;
  sets: SetLog[];
  completed: boolean;
  notes?: string;
}

export interface DayTrainingLog {
  day: string;
  exercises: ExerciseLog[];
}

export interface UserProgressLog {
  weight: number;
  weightUnit: 'kg' | 'lb';
  date: string; // YYYY-MM-DD
}

export interface UserSavedState {
  uid: string;
  profile: UserFormData;
  workoutPlan: PersonalizedPlan;
  workoutLogs: Record<string, DayTrainingLog>;
  completedDays: string[];
  weightProgress: UserProgressLog[];
  createdAt: string;
}
