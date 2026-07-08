import { UserFormData, PersonalizedPlan, DayMealPlan, MealPlanItem, WorkoutDay, Exercise } from '../types';

// Helper to recommend workout style
export function recommendWorkoutStyle(
  goal: string,
  activity: string,
  conditions: string[],
  preference?: string
): string {
  if (preference) return preference;
  
  const hasKneePain = conditions.includes('Knee Pain');
  const hasHighBP = conditions.includes('High Blood Pressure');
  
  if (hasKneePain) {
    if (goal === 'Lose Weight') return 'Walking';
    return 'Pilates';
  }
  if (hasHighBP) {
    return 'Yoga';
  }
  if (goal === 'Build Muscle') {
    return 'Gym Workout';
  }
  if (goal === 'Lose Weight') {
    return 'HIIT';
  }
  return 'Home Workout';
}

// Exercises templates by style and day focus
const EXERCISE_TEMPLATES: Record<string, Record<string, Omit<Exercise, 'id'>[]>> = {
  'Weight Training': {
    'upper': [
      {
        name: 'Dumbbell Floor Press',
        description: 'Lie flat on your back, knees bent, feet flat. Hold dumbbells over chest. Lower elbows to floor at 45 degrees, then press up.',
        videoYtId: 'P3m_Wpbc6jI', // working incline pushup / press reference
        defaultSets: 3,
        defaultReps: '10 reps',
        duration: '12 mins',
        estimatedCaloriesBurned: 90,
        muscleGroups: ['Chest', 'Triceps', 'Shoulders'],
        difficultyLevel: 'Beginner',
        restTime: '60s',
        safetyTips: ['Keep elbows tucked, do not flare them.', 'Control the descent, do not drop the weights.']
      },
      {
        name: 'Single-Arm Dumbbell Row',
        description: 'Support one knee and hand on a bench/bed. Hold dumbbell in free hand. Pull elbow back to hip, squeezing shoulder blade.',
        videoYtId: 'I-7F-C8F1E0',
        defaultSets: 3,
        defaultReps: '12 reps/arm',
        duration: '12 mins',
        estimatedCaloriesBurned: 85,
        muscleGroups: ['Back', 'Biceps', 'Shoulders'],
        difficultyLevel: 'Beginner',
        restTime: '45s',
        safetyTips: ['Keep lower back flat, do not arch.', 'Pull with your back, not just your arm.']
      },
      {
        name: 'Seated Dumbbell Overhead Press',
        description: 'Sit upright on a stable chair. Press dumbbells straight overhead from shoulder level.',
        videoYtId: '2yjwHeE65j0',
        defaultSets: 3,
        defaultReps: '10 reps',
        duration: '10 mins',
        estimatedCaloriesBurned: 75,
        muscleGroups: ['Shoulders', 'Triceps'],
        difficultyLevel: 'Beginner',
        restTime: '60s',
        safetyTips: ['Brace core to protect spine.', 'Do not lock out elbows at the very top.']
      }
    ],
    'lower': [
      {
        name: 'Dumbbell Goblet Squat',
        description: 'Hold a single dumbbell or heavy bottle vertically at chest level. Keep chest high, squat down to parallel, stand up.',
        videoYtId: 'MeIi61GJeDo',
        defaultSets: 3,
        defaultReps: '12 reps',
        duration: '12 mins',
        estimatedCaloriesBurned: 110,
        muscleGroups: ['Quads', 'Glutes', 'Hamstrings'],
        difficultyLevel: 'Beginner',
        restTime: '60s',
        safetyTips: ['Keep heels flat on floor.', 'Make sure knees track in line with toes, do not cave in.']
      },
      {
        name: 'Romanian Deadlift (RDL)',
        description: 'Stand tall holding weights. Keep knees slightly bent. Pivot at hips, slide weights down thighs, squeezing glutes on return.',
        videoYtId: 'hCDzSR6bW10',
        defaultSets: 3,
        defaultReps: '10 reps',
        duration: '12 mins',
        estimatedCaloriesBurned: 95,
        muscleGroups: ['Hamstrings', 'Glutes', 'Lower Back'],
        difficultyLevel: 'Beginner',
        restTime: '60s',
        safetyTips: ['Never round your lower back.', 'Keep the weights close to your legs throughout.']
      },
      {
        name: 'Standing Calf Raise',
        description: 'Stand with balls of feet on a step. Raise heels high, squeeze calves, lower below step level.',
        videoYtId: 'gwLzbj9fSgU',
        defaultSets: 3,
        defaultReps: '15 reps',
        duration: '8 mins',
        estimatedCaloriesBurned: 50,
        muscleGroups: ['Calves'],
        difficultyLevel: 'Beginner',
        restTime: '45s',
        safetyTips: ['Move through full range of motion.', 'Avoid bouncing or using momentum.']
      }
    ],
    'full': [
      {
        name: 'Dumbbell Romanian Deadlift',
        description: 'Engage posterior chain with perfect control. Push hips backward while keeping shin bones vertical.',
        videoYtId: 'hCDzSR6bW10',
        defaultSets: 3,
        defaultReps: '10 reps',
        duration: '12 mins',
        estimatedCaloriesBurned: 100,
        muscleGroups: ['Hamstrings', 'Glutes'],
        difficultyLevel: 'Beginner',
        restTime: '60s',
        safetyTips: ['Keep chest up and shoulders pulled back.', 'Squeeze glutes at the top of the movement.']
      },
      {
        name: 'Incline Push-Ups',
        description: 'Elevate hands on a steady box or stair. Lower chest with controlled speed and press.',
        videoYtId: 'P3m_Wpbc6jI',
        defaultSets: 3,
        defaultReps: '12 reps',
        duration: '10 mins',
        estimatedCaloriesBurned: 80,
        muscleGroups: ['Chest', 'Triceps'],
        difficultyLevel: 'Beginner',
        restTime: '60s',
        safetyTips: ['Keep body in a solid straight line.', 'Don\'t let hips sag downward.']
      }
    ]
  },
  'HIIT': {
    'upper': [
      {
        name: 'Shadow Boxing Hooks & Jabs',
        description: 'Athletic stance, throw fast punches in controlled combos. Keeps shoulders active and heart rate high.',
        videoYtId: 'k_b-L7S6I4o',
        defaultSets: 3,
        defaultReps: '45 seconds',
        duration: '10 mins',
        estimatedCaloriesBurned: 120,
        muscleGroups: ['Shoulders', 'Core', 'Cardio'],
        difficultyLevel: 'Intermediate',
        restTime: '30s',
        safetyTips: ['Avoid locking elbows on punch extensions.', 'Pivot feet for power and safety.']
      },
      {
        name: 'Mountain Climbers',
        description: 'Plank position. Drive knees in toward chest alternately in rapid, running motion.',
        videoYtId: 'pSHjTRCQxIw', // plank variant
        defaultSets: 3,
        defaultReps: '30 seconds',
        duration: '8 mins',
        estimatedCaloriesBurned: 110,
        muscleGroups: ['Abdominals', 'Cardio', 'Shoulders'],
        difficultyLevel: 'Intermediate',
        restTime: '30s',
        safetyTips: ['Keep hips level, do not bounce high.', 'Distribute weight evenly across hands.']
      }
    ],
    'lower': [
      {
        name: 'Jumping Jacks Flow',
        description: 'Standard cardio movement. Coordinate arms and legs in rapid sequence.',
        videoYtId: 'k_b-L7S6I4o',
        defaultSets: 4,
        defaultReps: '40 seconds',
        duration: '12 mins',
        estimatedCaloriesBurned: 140,
        muscleGroups: ['Legs', 'Calves', 'Cardio'],
        difficultyLevel: 'Beginner',
        restTime: '30s',
        safetyTips: ['Land softly on balls of feet.', 'Wear supportive running shoes.']
      },
      {
        name: 'Speed Squats',
        description: 'Perform bodyweight squats at a fast, steady tempo while maintaining clean form.',
        videoYtId: 'gcNh17Ckjco',
        defaultSets: 3,
        defaultReps: '30 seconds',
        duration: '10 mins',
        estimatedCaloriesBurned: 125,
        muscleGroups: ['Quads', 'Glutes', 'Cardio'],
        difficultyLevel: 'Beginner',
        restTime: '30s',
        safetyTips: ['Do not compromise form for speed.', 'Keep weight firmly in heels.']
      }
    ],
    'full': [
      {
        name: 'Plank Jacks',
        description: 'In forearm plank position, hop feet apart and back together like jumping jacks.',
        videoYtId: 'pSHjTRCQxIw',
        defaultSets: 3,
        defaultReps: '30 seconds',
        duration: '10 mins',
        estimatedCaloriesBurned: 115,
        muscleGroups: ['Core', 'Cardio', 'Glutes'],
        difficultyLevel: 'Intermediate',
        restTime: '30s',
        safetyTips: ['Brace abs to keep back perfectly flat.', 'Keep breathing steady, do not hold breath.']
      }
    ]
  },
  'Yoga': {
    'upper': [
      {
        name: 'Cat-Cow Spinal Flow',
        description: 'On hands and knees. Arch back on inhale (cow), round back and tuck chin on exhale (cat).',
        videoYtId: 'w_Vhp_C_bB0',
        defaultSets: 2,
        defaultReps: '10 cycles',
        duration: '8 mins',
        estimatedCaloriesBurned: 35,
        muscleGroups: ['Spine', 'Shoulders', 'Neck'],
        difficultyLevel: 'Beginner',
        restTime: '15s',
        safetyTips: ['Synchronize your breath with movement.', 'Move gently within comfort limits.']
      },
      {
        name: 'Downward Facing Dog',
        description: 'Push hips high, making an inverted V shape. Press heels down, extend arms and relax neck.',
        videoYtId: 'gcNh17Ckjco', // yoga reference fallback
        defaultSets: 3,
        defaultReps: '5 deep breaths',
        duration: '10 mins',
        estimatedCaloriesBurned: 45,
        muscleGroups: ['Shoulders', 'Hamstrings', 'Arms'],
        difficultyLevel: 'Beginner',
        restTime: '30s',
        safetyTips: ['Spread fingers wide to protect wrists.', 'Bend knees slightly if hamstrings feel tight.']
      }
    ],
    'lower': [
      {
        name: 'Warrior II Pose',
        description: 'Wide stance, turn front foot out. Bend front knee, extend arms parallel to floor, gaze forward.',
        videoYtId: '6veP60I26_M',
        defaultSets: 3,
        defaultReps: '5 deep breaths/side',
        duration: '10 mins',
        estimatedCaloriesBurned: 50,
        muscleGroups: ['Quads', 'Glutes', 'Hip Flexors'],
        difficultyLevel: 'Beginner',
        restTime: '20s',
        safetyTips: ['Keep front knee stacked directly over ankle.', 'Keep torso centered, do not lean forward.']
      },
      {
        name: 'Tree Balance Pose',
        description: 'Stand on one foot, place sole of other foot against calf or inner thigh. Balance with hands at chest.',
        videoYtId: 'H_3-1A68U-U',
        defaultSets: 2,
        defaultReps: '30 seconds/side',
        duration: '8 mins',
        estimatedCaloriesBurned: 30,
        muscleGroups: ['Ankles', 'Core Balance'],
        difficultyLevel: 'Beginner',
        restTime: '15s',
        safetyTips: ['Do not place foot directly on the knee joint.', 'Focus gaze on a still point on the wall.']
      }
    ],
    'full': [
      {
        name: 'Gentle Child\'s Pose Stretch',
        description: 'Kneel, sit back on heels, fold forward extending arms in front, resting forehead on mat.',
        videoYtId: '5DqTuWve9t8',
        defaultSets: 1,
        defaultReps: '2 mins hold',
        duration: '5 mins',
        estimatedCaloriesBurned: 15,
        muscleGroups: ['Lower Back', 'Shoulders', 'Hips'],
        difficultyLevel: 'Beginner',
        restTime: '0s',
        safetyTips: ['Relax completely and focus on deep breathing.', 'Separate knees wider to accommodate chest comfortably.']
      }
    ]
  }
};

// Fallback template if style is not weight, hiit, or yoga (like walking, aerobics, home, etc.)
const GENERAL_EXERCISES: Record<string, Omit<Exercise, 'id'>[]> = {
  'upper': [
    {
      name: 'Bird-Dog Spinal Balance',
      description: 'On hands and knees, reach opposite arm and leg straight out. Keeps spine neutral and core stable.',
      videoYtId: 'wiFNA3Eq9_0',
      defaultSets: 3,
      defaultReps: '12 reps/side',
      duration: '10 mins',
      estimatedCaloriesBurned: 60,
      muscleGroups: ['Lower Back', 'Core', 'Glutes'],
      difficultyLevel: 'Beginner',
      restTime: '30s',
      safetyTips: ['Keep hips square to the ground, do not rotate.', 'Move slow and controlled.']
    },
    {
      name: 'Wall Push-Ups',
      description: 'Stand arm\'s length from wall, place palms flat, bend elbows and lean in, press away.',
      videoYtId: 'P3m_Wpbc6jI',
      defaultSets: 3,
      defaultReps: '12 reps',
      duration: '8 mins',
      estimatedCaloriesBurned: 55,
      muscleGroups: ['Chest', 'Shoulders', 'Triceps'],
      difficultyLevel: 'Beginner',
      restTime: '45s',
      safetyTips: ['Keep core braced, body straight.', 'Control the speed of movement.']
    }
  ],
  'lower': [
    {
      name: 'Glute Bridge Holds',
      description: 'Lie on back, feet flat. Lift hips, squeeze glutes at the peak for 2 seconds, lower slowly.',
      videoYtId: 'wPM8coae1vM',
      defaultSets: 3,
      defaultReps: '12 reps',
      duration: '10 mins',
      estimatedCaloriesBurned: 70,
      muscleGroups: ['Glutes', 'Hamstrings', 'Core'],
      difficultyLevel: 'Beginner',
      restTime: '45s',
      safetyTips: ['Drive through your heels, not your toes.', 'Keep hips level throughout the movement.']
    },
    {
      name: 'Single Leg Balance Stand',
      description: 'Stand on one leg, raising opposite knee high. Excellent for joint and core stabilization.',
      videoYtId: 'H_3-1A68U-U',
      defaultSets: 3,
      defaultReps: '30s hold/side',
      duration: '8 mins',
      estimatedCaloriesBurned: 40,
      muscleGroups: ['Ankles', 'Core', 'Calves'],
      difficultyLevel: 'Beginner',
      restTime: '30s',
      safetyTips: ['Stand near a wall for support if needed.', 'Engage abdominal wall to keep balance.']
    }
  ],
  'full': [
    {
      name: 'Deadbug Coordination',
      description: 'On back, extend opposite arm and leg while pressing lower back flat to floor.',
      videoYtId: '4XLEnwUr1gE',
      defaultSets: 3,
      defaultReps: '12 reps/side',
      duration: '10 mins',
      estimatedCaloriesBurned: 65,
      muscleGroups: ['Core', 'Abdominals'],
      difficultyLevel: 'Beginner',
      restTime: '30s',
      safetyTips: ['Do not let your lower back lift off the floor.', 'Exhale as you extend your limbs.']
    }
  ]
};

// Generate 7 Days Workout Schedule procedurally
function generateWorkoutPlan(
  goal: string,
  style: string,
  conditions: string[]
): WorkoutDay[] {
  const hasKneePain = conditions.includes('Knee Pain');
  const hasHighBP = conditions.includes('High Blood Pressure');
  
  const kneeMsg = hasKneePain ? ' (Knee-friendly low-impact)' : '';
  const bpMsg = hasHighBP ? ' (Gentle tempo, rest if dizzy)' : '';
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const schedule: WorkoutDay[] = [];
  
  days.forEach((day) => {
    let focus: 'upper' | 'lower' | 'full' | 'rest' = 'rest';
    let activity = 'Active Recovery Rest';
    let details = 'A peaceful recovery day focusing on clean hydration and walking.';
    let type: 'workout' | 'cardio' | 'rest' = 'rest';
    
    if (day === 'Monday') {
      focus = 'upper';
      activity = `${style} - Upper Body Focus${kneeMsg}${bpMsg}`;
      details = `Beginner-friendly ${style} session focusing on the chest, shoulders, and back alignment.`;
      type = 'workout';
    } else if (day === 'Tuesday') {
      focus = 'rest';
      activity = 'Rest & Stretch';
      details = '15-minute gentle mobility routine to release neck, chest, and hip tightness.';
      type = 'rest';
    } else if (day === 'Wednesday') {
      focus = 'lower';
      activity = `${style} - Lower Body Focus${kneeMsg}${bpMsg}`;
      details = `Leg and glute routine styled with ${style} adjustments to protect joints and build tone.`;
      type = 'workout';
    } else if (day === 'Thursday') {
      focus = 'rest';
      activity = 'Complete Rest Day';
      details = 'Full recovery. Focus on meal preparations, deep hydration, and restorative sleep.';
      type = 'rest';
    } else if (day === 'Friday') {
      focus = 'full';
      activity = `${style} - Core & Stability${kneeMsg}${bpMsg}`;
      details = `Core-centric ${style} session to develop trunk stability, balance, and posturing.`;
      type = 'workout';
    } else if (day === 'Saturday') {
      focus = 'rest';
      activity = 'Cardio Recovery Walk';
      details = '20-30 minutes brisk conversational walk (Zone 2) to increase heart-lung blood flow.';
      type = 'cardio';
    } else if (day === 'Sunday') {
      focus = 'rest';
      activity = 'Rest & Deep Breathwork';
      details = '10 minutes deep recovery breathing to calm the nervous system and plan the week.';
      type = 'rest';
    }
    
    // Choose exercises
    let exercises: Exercise[] = [];
    if (type === 'workout') {
      const templatesByStyle = EXERCISE_TEMPLATES[style] || EXERCISE_TEMPLATES['Weight Training'];
      const rawExercises = templatesByStyle[focus] || GENERAL_EXERCISES[focus];
      
      exercises = rawExercises.map((raw, idx) => {
        let name = raw.name;
        let description = raw.description;
        let videoYtId = raw.videoYtId;
        
        // Adapt if knee pain
        if (hasKneePain && focus === 'lower' && name.toLowerCase().includes('squat')) {
          name = 'Wall Sit Isometric Hold';
          description = 'Lean your back flat on a solid wall. Lower until hips are at ~90 degrees. Squeeze quads and hold. Zero joint friction!';
          videoYtId = 'y-wV4Hp9wg8';
        }
        
        return {
          id: `${day.toLowerCase()}_ex_${idx}`,
          name,
          description,
          videoYtId,
          defaultSets: raw.defaultSets,
          defaultReps: raw.defaultReps,
          duration: raw.duration,
          estimatedCaloriesBurned: raw.estimatedCaloriesBurned,
          muscleGroups: raw.muscleGroups,
          difficultyLevel: raw.difficultyLevel,
          restTime: raw.restTime,
          safetyTips: raw.safetyTips
        };
      });
    }
    
    // Calculate totals for active days
    const duration = type === 'workout' ? '35-40 mins' : type === 'cardio' ? '30 mins' : 'Rest';
    const estimatedCaloriesBurned = type === 'workout' 
      ? exercises.reduce((acc, curr) => acc + curr.estimatedCaloriesBurned, 0)
      : type === 'cardio' ? 150 : 0;
      
    const muscleGroups = type === 'workout' 
      ? Array.from(new Set(exercises.flatMap(e => e.muscleGroups)))
      : [];
      
    const safetyTips = type === 'workout'
      ? Array.from(new Set(exercises.flatMap(e => e.safetyTips)))
      : [
          'Hydrate before, during, and after sessions.',
          'Focus on slow, full, deep nasal breathing.',
          'If you experience dizziness, stop immediately and sit down.'
        ];
        
    schedule.push({
      day,
      activity,
      details,
      type,
      workoutType: style,
      exercises,
      duration,
      estimatedCaloriesBurned,
      muscleGroups,
      difficultyLevel: 'Beginner',
      restTime: type === 'workout' ? '60s' : 'N/A',
      safetyTips
    });
  });
  
  return schedule;
}

// Generate Meal Plan procedurally and scale calories and macronutrients to exactly fit targets!
function generateMealPlan(
  targetCalories: number,
  proteinGrams: number,
  carbsGrams: number,
  fatsGrams: number,
  conditions: string[]
): DayMealPlan[] {
  const isDiabetes = conditions.includes('Diabetes');
  const isHighBP = conditions.includes('High Blood Pressure');
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  // Base meals depending on Diabetes profile
  const mealTemplates = isDiabetes ? {
    breakfast: {
      name: 'Spinach & Avocado Egg Scramble',
      description: '3 egg whites scrambled with baby spinach, cherry tomatoes, and 1/4 sliced avocado. Served with 1 slice whole-wheat toast.'
    },
    morningSnack: {
      name: 'Greek Yogurt with Walnuts',
      description: 'Sugar-free Greek yogurt topped with raw walnuts and a pinch of ground cinnamon.'
    },
    lunch: {
      name: 'Mediterranean Salmon Salad',
      description: 'Baked salmon fillet served over a bed of mixed greens, cucumber, olives, and lemon-herb dressing.'
    },
    afternoonSnack: {
      name: 'Hummus & Crisp Cucumber Slices',
      description: 'Fresh cucumber rounds paired with 2 tablespoons of traditional garlic hummus.'
    },
    dinner: {
      name: 'Lemon Herb Stir-Fried Tofu',
      description: 'Stir-fried firm tofu with broccoli florets, bell peppers, and snap peas in a dash of low-sodium soy sauce.'
    }
  } : {
    breakfast: {
      name: 'Warm Cinnamon Blueberry Oatmeal',
      description: 'Rolled oats simmered in unsweetened almond milk, loaded with fresh blueberries and chia seeds.'
    },
    morningSnack: {
      name: 'Fresh Apple & Peanut Butter',
      description: '1 medium crisp apple sliced and served with 1 tablespoon of all-natural organic peanut butter.'
    },
    lunch: {
      name: 'Grilled Chicken Sweet Potato Mash',
      description: 'Grilled tender chicken breast served with steamed mashed sweet potato and roasted asparagus.'
    },
    afternoonSnack: {
      name: 'Low-Fat Cottage Cheese with Pineapple',
      description: 'Light cottage cheese topped with fresh pineapple chunks for a perfect protein-carb blend.'
    },
    dinner: {
      name: 'Baked Cod with Roasted Vegetables',
      description: 'Flaky baked cod fillet seasoned with garlic and lemon, served with roasted zucchini and bell peppers.'
    }
  };

  // DASH / Low Sodium adjustments for High Blood Pressure
  if (isHighBP) {
    mealTemplates.breakfast.name += ' (No Salt Added)';
    mealTemplates.breakfast.description += ' Seasoned with fresh herbs instead of salt.';
    mealTemplates.lunch.name += ' (DASH Approved)';
    mealTemplates.lunch.description += ' Prepared completely salt-free, using lime zest and garlic for savory flavor.';
    mealTemplates.dinner.name += ' (Heart-Healthy Low Sodium)';
    mealTemplates.dinner.description += ' Sautéed with garlic, onion, and black pepper; no sodium additions.';
  }

  // Percent caloric distributions
  const distributions = {
    breakfast: { calPct: 0.25, proPct: 0.25, carbPct: 0.25, fatPct: 0.25 },
    morningSnack: { calPct: 0.10, proPct: 0.10, carbPct: 0.10, fatPct: 0.10 },
    lunch: { calPct: 0.30, proPct: 0.30, carbPct: 0.30, fatPct: 0.30 },
    afternoonSnack: { calPct: 0.10, proPct: 0.10, carbPct: 0.10, fatPct: 0.10 },
    dinner: { calPct: 0.25, proPct: 0.25, carbPct: 0.25, fatPct: 0.25 },
  };

  const plan: DayMealPlan[] = [];

  days.forEach((day, idx) => {
    // Add minor procedural variation to names based on day to make it look extremely custom
    const breakfastVar = idx % 2 === 0 ? mealTemplates.breakfast : {
      name: 'Protein Berry Chia Bowl',
      description: 'Chia pudding base layered with organic strawberries, organic protein powder, and pumpkin seeds.'
    };
    
    const lunchVar = idx % 2 === 0 ? mealTemplates.lunch : {
      name: 'Shaved Turkey Quinoa Bowl',
      description: 'Lean sliced turkey breast tossed with red quinoa, cherry tomatoes, baby spinach, and oil-lemon glaze.'
    };
    
    const dinnerVar = idx % 2 === 0 ? mealTemplates.dinner : {
      name: 'Pan-Seared Tilapia with Broccoli',
      description: 'Crisp seared tilapia fillet paired with garlic steamed broccoli and roasted cauliflower mash.'
    };

    const makeMeal = (base: { name: string; description: string }, dist: typeof distributions.breakfast): MealPlanItem => {
      return {
        name: base.name,
        description: base.description,
        calories: Math.round(targetCalories * dist.calPct),
        protein: Math.round(proteinGrams * dist.proPct),
        carbs: Math.round(carbsGrams * dist.carbPct),
        fat: Math.round(fatsGrams * dist.fatPct),
      };
    };

    plan.push({
      day,
      breakfast: makeMeal(breakfastVar, distributions.breakfast),
      morningSnack: makeMeal(mealTemplates.morningSnack, distributions.morningSnack),
      lunch: makeMeal(lunchVar, distributions.lunch),
      afternoonSnack: makeMeal(mealTemplates.afternoonSnack, distributions.afternoonSnack),
      dinner: makeMeal(dinnerVar, distributions.dinner),
    });
  });

  return plan;
}

export function calculatePersonalizedPlan(data: UserFormData): PersonalizedPlan {
  const {
    name,
    age,
    gender,
    heightCm,
    currentWeight,
    targetWeight,
    fitnessGoal,
    activityLevel,
    healthConditions,
    preferredWorkoutStyle
  } = data;

  // 1. Calculate BMR (Mifflin-St Jeor)
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * currentWeight + 6.25 * heightCm - 5 * age + 5;
  } else if (gender === 'female') {
    bmr = 10 * currentWeight + 6.25 * heightCm - 5 * age - 161;
  } else {
    // Other (average multiplier)
    bmr = 10 * currentWeight + 6.25 * heightCm - 5 * age - 78;
  }

  // 2. TDEE Multipliers
  let activityMultiplier = 1.2;
  switch (activityLevel) {
    case 'Sedentary':
      activityMultiplier = 1.2;
      break;
    case 'Lightly Active':
      activityMultiplier = 1.375;
      break;
    case 'Moderately Active':
      activityMultiplier = 1.55;
      break;
    case 'Very Active':
      activityMultiplier = 1.725;
      break;
  }

  const tdee = bmr * activityMultiplier;

  // 3. Calorie Targets based on Goals
  let dailyCalories = Math.round(tdee);
  if (fitnessGoal === 'Lose Weight') {
    dailyCalories = Math.round(tdee - 500);
    // Safe minimum boundaries
    const safeMin = gender === 'female' ? 1200 : 1500;
    if (dailyCalories < safeMin) {
      dailyCalories = safeMin;
    }
  } else if (fitnessGoal === 'Build Muscle') {
    dailyCalories = Math.round(tdee + 300);
  }

  // 4. Protein / Carbs / Fats Distribution
  let proteinGrams = 0;
  let fatsGrams = 0;
  let carbsGrams = 0;

  if (fitnessGoal === 'Build Muscle') {
    proteinGrams = Math.round(currentWeight * 2.0);
    fatsGrams = Math.round((dailyCalories * 0.25) / 9);
    const remainingKcal = dailyCalories - (proteinGrams * 4 + fatsGrams * 9);
    carbsGrams = Math.round(remainingKcal / 4);
  } else if (fitnessGoal === 'Lose Weight') {
    proteinGrams = Math.round(currentWeight * 1.8);
    fatsGrams = Math.round((dailyCalories * 0.22) / 9);
    const remainingKcal = dailyCalories - (proteinGrams * 4 + fatsGrams * 9);
    carbsGrams = Math.round(remainingKcal / 4);
  } else {
    proteinGrams = Math.round(currentWeight * 1.5);
    fatsGrams = Math.round((dailyCalories * 0.25) / 9);
    const remainingKcal = dailyCalories - (proteinGrams * 4 + fatsGrams * 9);
    carbsGrams = Math.round(remainingKcal / 4);
  }

  // Ensure positive values
  proteinGrams = Math.max(proteinGrams, 40);
  fatsGrams = Math.max(fatsGrams, 30);
  carbsGrams = Math.max(carbsGrams, 50);

  // 5. Water Goal
  let waterGoalLiters = 2.5;
  if (activityLevel === 'Very Active') {
    waterGoalLiters = 3.0;
  }

  // Recommend / Use workout style
  const recommendedStyle = recommendWorkoutStyle(fitnessGoal, activityLevel, healthConditions, preferredWorkoutStyle);

  // 6. Generate Workout Schedule
  const workoutSchedule = generateWorkoutPlan(fitnessGoal, recommendedStyle, healthConditions);

  // 7. Generate Meal Plan
  const mealPlan = generateMealPlan(dailyCalories, proteinGrams, carbsGrams, fatsGrams, healthConditions);

  // 8. Create Custom Nutrition Tips
  const nutritionTips: string[] = [];
  if (fitnessGoal === 'Lose Weight') {
    nutritionTips.push('Focus on dietary fibers: Fiber slows your digestion rate, preventing insulin drops and cravings.');
    nutritionTips.push('Water Timing: Drinking 16oz of water 20 minutes before a meal naturally promotes perfect portion control.');
  } else if (fitnessGoal === 'Build Muscle') {
    nutritionTips.push('Consistently spread protein intake across 4-5 small meals to maintain a continuous muscle protein synthesis.');
    nutritionTips.push('Incorporate healthy dense fats like avocados, walnuts, or olive oils to hit clean surplus targets.');
  } else {
    nutritionTips.push('Emphasize whole foods over processed powders. Whole vegetables and high fiber legumes are ideal.');
  }

  if (healthConditions.includes('Diabetes')) {
    nutritionTips.push('⚠️ General Wellness Suggestion: Monitor carbohydrate glycemic indices. Focus on slow carbs (like oats/quinoa) paired with fibers.');
  }
  if (healthConditions.includes('High Blood Pressure')) {
    nutritionTips.push('⚠️ General Wellness Suggestion: Use alternative spice enhancers (paprika, garlic, oregano) to reduce sodium reliance.');
  }

  // 9. Motivational Message
  const motivationalMessage = `Keep moving, ${name}! Your metabolic rate calculations show you burn roughly ${Math.round(tdee)} calories a day. Consistently eating around ${dailyCalories} calories and training with your personalized ${recommendedStyle} routine will lead to amazing results. Believe in your journey!`;

  return {
    bmr: Math.round(bmr),
    dailyCalories,
    waterGoalLiters,
    proteinGrams,
    carbsGrams,
    fatsGrams,
    workoutSchedule,
    mealPlan,
    nutritionTips,
    motivationalMessage
  };
}
