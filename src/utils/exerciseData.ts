export interface Exercise {
  id: string;
  name: string;
  description: string;
  videoYtId: string; // Real YouTube Video ID for interactive video tutorial iframe
  defaultSets: number;
  defaultReps: string;
}

export function getExercisesForDay(
  day: string,
  fitnessGoal: string,
  hasKneePain: boolean
): Exercise[] {
  const normalizedDay = day.trim().toLowerCase();

  if (fitnessGoal === 'Lose Weight') {
    switch (normalizedDay) {
      case 'monday':
        return hasKneePain
          ? [
              {
                id: 'lw_mon_knee_wall_sits',
                name: 'Wall Sits',
                description: 'Press your lower back firmly against a wall. Lower until thighs are parallel to ground (90 degrees). Keep weight in your heels.',
                videoYtId: 'y-wV4Hp9wg8',
                defaultSets: 3,
                defaultReps: '30 seconds'
              },
              {
                id: 'lw_mon_knee_glute_bridges',
                name: 'Glute Bridges',
                description: 'Lie on your back, knees bent, feet flat on floor. Drive through heels to raise hips, squeezing glutes hard at the top.',
                videoYtId: 'wPM8coae1vM',
                defaultSets: 3,
                defaultReps: '12 reps'
              },
              {
                id: 'lw_mon_knee_incline_pushups',
                name: 'Incline Push-Ups',
                description: 'Place hands on a elevated table or wall. Maintain a straight plank line from head to heel. Lower chest to platform and press back up.',
                videoYtId: 'P3m_Wpbc6jI',
                defaultSets: 3,
                defaultReps: '10 reps'
              },
              {
                id: 'lw_mon_knee_birddogs',
                name: 'Bird-Dog Stability',
                description: 'On hands and knees, extend opposite arm and leg straight out. Maintain flat hips and return to center with control.',
                videoYtId: 'wiFNA3Eq9_0',
                defaultSets: 3,
                defaultReps: '12 reps/side'
              }
            ]
          : [
              {
                id: 'lw_mon_std_squats',
                name: 'Bodyweight Squats',
                description: 'Keep feet shoulder-width. Sit hips back as if in a chair. Lower until thighs are parallel to ground, chest up.',
                videoYtId: 'gcNh17Ckjco',
                defaultSets: 3,
                defaultReps: '10 reps'
              },
              {
                id: 'lw_mon_std_incline_pushups',
                name: 'Incline Push-Ups',
                description: 'Place hands on stairs, bench or counter. Keep core braced, lower chest and push up. Great beginner-friendly variation.',
                videoYtId: 'P3m_Wpbc6jI',
                defaultSets: 3,
                defaultReps: '10 reps'
              },
              {
                id: 'lw_mon_std_reverse_lunges',
                name: 'Reverse Lunges',
                description: 'Step one foot backward and drop knee toward the ground. Keep front knee behind front toes. Return to standing.',
                videoYtId: 'O_YAs7PZIDc',
                defaultSets: 3,
                defaultReps: '8 reps/leg'
              },
              {
                id: 'lw_mon_std_birddogs',
                name: 'Bird-Dog Stability',
                description: 'On hands and knees, reach opposite arm and leg forward and backward. Brace core and avoid arching lower back.',
                videoYtId: 'wiFNA3Eq9_0',
                defaultSets: 3,
                defaultReps: '12 reps/side'
              }
            ];

      case 'tuesday':
        return [
          {
            id: 'lw_tue_mobility_stretches',
            name: 'Gentle Full-Body Stretching & Mobility',
            description: 'Focus on loosening tight hips, lower back release, and opening up shoulders. Move through slow deep breathing.',
            videoYtId: 'g_tea8ZNk5A',
            defaultSets: 1,
            defaultReps: '15 mins'
          }
        ];

      case 'wednesday':
        return [
          {
            id: 'lw_wed_zone2_cardio',
            name: 'Zone 2 Low-Intensity Cardio',
            description: 'Engage in brisk walking, swimming, or stationary biking. Maintain a conversational pace where you can talk but not sing.',
            videoYtId: '9X-G0754i7U',
            defaultSets: 1,
            defaultReps: '30 mins'
          }
        ];

      case 'thursday':
        return [
          {
            id: 'lw_thu_mindful_breathing',
            name: 'Diaphragmatic Breathing Recovery',
            description: 'Practice deep 4-7-8 recovery breathing on a floor mat to calm the nervous system and promote deep tissue oxygenation.',
            videoYtId: '5DqTuWve9t8',
            defaultSets: 1,
            defaultReps: '10 mins'
          }
        ];

      case 'friday':
        return [
          {
            id: 'lw_fri_plank',
            name: 'Standard Forearm Plank',
            description: 'Squeeze glutes, push floor away through forearms, and maintain a perfectly straight body alignment. Draw belly button in.',
            videoYtId: 'pSHjTRCQxIw',
            defaultSets: 3,
            defaultReps: '30s hold'
          },
          {
            id: 'lw_fri_side_plank',
            name: 'Side Plank (Knees or Feet)',
            description: 'Support bodyweight on elbow and side of knee/foot. Lift hips high. Focus on lateral core stability.',
            videoYtId: 'K2VljzCC16g',
            defaultSets: 2,
            defaultReps: '15s/side'
          },
          {
            id: 'lw_fri_glute_bridges',
            name: 'Glute Bridges',
            description: 'Keep feet flat. Press hips up and squeeze glutes. Relieves compression in lumbar joints.',
            videoYtId: 'wPM8coae1vM',
            defaultSets: 3,
            defaultReps: '12 reps'
          },
          {
            id: 'lw_fri_deadbugs',
            name: 'Deadbug Core Control',
            description: 'Lie on back, arms up, knees at 90. Lower opposite arm and leg while holding lower back flat against floor. Do not arch.',
            videoYtId: '4XLEnwUr1gE',
            defaultSets: 3,
            defaultReps: '10 reps/side'
          }
        ];

      case 'saturday':
        return [
          {
            id: 'lw_sat_recovery_walk',
            name: 'Active Recovery Walk',
            description: 'A relaxed outdoor stroll. Excellent for flushing out lactic acid, reducing stress hormones, and boosting blood circulation.',
            videoYtId: '9X-G0754i7U',
            defaultSets: 1,
            defaultReps: '20-30 mins'
          }
        ];

      case 'sunday':
        return [
          {
            id: 'lw_sun_recovery',
            name: 'Full Body Rest & Active Stretch',
            description: 'Focus entirely on hydration, healthy grocery selection, and deep joint restorative stretch routines.',
            videoYtId: 'g_tea8ZNk5A',
            defaultSets: 1,
            defaultReps: '10 mins'
          }
        ];

      default:
        return [];
    }
  } else if (fitnessGoal === 'Build Muscle') {
    switch (normalizedDay) {
      case 'monday':
        return [
          {
            id: 'bm_mon_incline_pushups',
            name: 'Incline Push-Ups',
            description: 'Using an elevated stable platform. Brace core, bring chest to platform, and push through palm bases. Safeguards wrists and shoulders.',
            videoYtId: 'P3m_Wpbc6jI',
            defaultSets: 3,
            defaultReps: '12 reps'
          },
          {
            id: 'bm_mon_rows',
            name: 'Dumbbell or Band Rows',
            description: 'Hinge slightly at hips, pulling weight back toward your pocket. Squeeze shoulder blade hard at peak squeeze.',
            videoYtId: 'I-7F-C8F1E0',
            defaultSets: 3,
            defaultReps: '12 reps'
          },
          {
            id: 'bm_mon_overhead_press',
            name: 'Overhead Shoulder Press',
            description: 'Sit or stand tall. Press dumbbells/bands straight up overhead. Keep core engaged to protect lower back.',
            videoYtId: '2yjwHeE65j0',
            defaultSets: 3,
            defaultReps: '10 reps'
          },
          {
            id: 'bm_mon_plank',
            name: 'Forearm Plank Hold',
            description: 'Squeeze shoulder blades, brace abdominal wall, and squeeze quads/glutes to maintain high tension.',
            videoYtId: 'pSHjTRCQxIw',
            defaultSets: 3,
            defaultReps: '30s hold'
          }
        ];

      case 'tuesday':
        return [
          {
            id: 'bm_tue_rest_stretch',
            name: 'Deep Upper Body Mobility & Rest',
            description: 'Stretch the chest, latissimus dorsi, and shoulders to accelerate restoration. Rest well.',
            videoYtId: 'g_tea8ZNk5A',
            defaultSets: 1,
            defaultReps: '15 mins'
          }
        ];

      case 'wednesday':
        return hasKneePain
          ? [
              {
                id: 'bm_wed_knee_glute_bridges',
                name: 'Glute Bridges (Weighted if comfortable)',
                description: 'Hold a light dumbbell or water bottle on your hips. Push hips up and hold for 2s at the top before descending.',
                videoYtId: 'wPM8coae1vM',
                defaultSets: 3,
                defaultReps: '15 reps'
              },
              {
                id: 'bm_wed_knee_ham_curls',
                name: 'Lying Hamstring Curls (With Band or Bottle)',
                description: 'Lie on belly, squeeze a water bottle or resistance band between feet, curl heels toward buttocks with control.',
                videoYtId: 'wPM8coae1vM', // fallback link but specific to hamstrings focus
                defaultSets: 3,
                defaultReps: '12 reps'
              },
              {
                id: 'bm_wed_knee_wall_sits',
                name: 'Wall Sits Isometric Hold',
                description: 'Rest back on wall. Maintain perfect alignment to load quad muscles without knee shear strain.',
                videoYtId: 'y-wV4Hp9wg8',
                defaultSets: 3,
                defaultReps: '30s hold'
              },
              {
                id: 'bm_wed_knee_calf_raises',
                name: 'Standing Calf Raises',
                description: 'Raise heels high onto balls of feet, hold 1s, and lower below level of step to get full stretch.',
                videoYtId: 'gwLzbj9fSgU',
                defaultSets: 3,
                defaultReps: '15 reps'
              }
            ]
          : [
              {
                id: 'bm_wed_std_goblet_squats',
                name: 'Goblet squats',
                description: 'Hold a heavy bottle or dumbbell close to your chest. Keep back flat, descend until thighs are parallel, stand up.',
                videoYtId: 'MeIi61GJeDo',
                defaultSets: 3,
                defaultReps: '12 reps'
              },
              {
                id: 'bm_wed_std_rdls',
                name: 'Romanian Deadlifts (RDLs)',
                description: 'Hold dumbbells in front. Keep back flat and slide weights down legs while pushing hips back. Feel hamstring stretch.',
                videoYtId: 'hCDzSR6bW10',
                defaultSets: 3,
                defaultReps: '10 reps'
              },
              {
                id: 'bm_wed_std_step_ups',
                name: 'Step-ups on Low Bench',
                description: 'Step up with left foot, drive through heel to stand tall. Step down with control. Alternate feet.',
                videoYtId: 'dQqApCGd5Ss',
                defaultSets: 3,
                defaultReps: '8 reps/leg'
              },
              {
                id: 'bm_wed_std_calf_raises',
                name: 'Standing Calf Raises',
                description: 'Raise bodyweight up on tiptoes. Focus on complete range of motion at top ankle extension.',
                videoYtId: 'gwLzbj9fSgU',
                defaultSets: 3,
                defaultReps: '15 reps'
              }
            ];

      case 'thursday':
        return [
          {
            id: 'bm_thu_rest',
            name: 'Complete Rest Day & Meal Prep',
            description: 'Prioritize protein macros, hydrate, and allow central nervous system to recover completely from loading.',
            videoYtId: '5DqTuWve9t8',
            defaultSets: 1,
            defaultReps: 'Full Rest'
          }
        ];

      case 'friday':
        return hasKneePain
          ? [
              {
                id: 'bm_fri_knee_glute_bridges',
                name: 'Glute Bridges',
                description: 'Raise pelvis, squeeze glutes. Strengthens posterior chain without stressing knee cartilage.',
                videoYtId: 'wPM8coae1vM',
                defaultSets: 3,
                defaultReps: '15 reps'
              },
              {
                id: 'bm_fri_knee_incline_pushups',
                name: 'Incline Push-Ups',
                description: 'Keep core tight. Focus on controlled eccentric (lowering) phase to build muscle fibers.',
                videoYtId: 'P3m_Wpbc6jI',
                defaultSets: 3,
                defaultReps: '12 reps'
              },
              {
                id: 'bm_fri_knee_birddogs',
                name: 'Bird-Dog Stability',
                description: 'Brace core and glutes. Squeeze at peak of extension.',
                videoYtId: 'wiFNA3Eq9_0',
                defaultSets: 3,
                defaultReps: '12 reps/side'
              },
              {
                id: 'bm_fri_knee_seated_rows',
                name: 'Seated Rows (Band or Towel)',
                description: 'Pull handles back, keep shoulders depressed. Focus on upper back scapula squeeze.',
                videoYtId: 'GZbfZ033fEs',
                defaultSets: 3,
                defaultReps: '12 reps'
              }
            ]
          : [
              {
                id: 'bm_fri_std_squats',
                name: 'Bodyweight Squats',
                description: 'Lower slowly, stand up explosively while engaging glutes and thighs. Maintain straight chest alignment.',
                videoYtId: 'gcNh17Ckjco',
                defaultSets: 3,
                defaultReps: '15 reps'
              },
              {
                id: 'bm_fri_std_pushups',
                name: 'Standard Push-Ups',
                description: 'On floor, knees or toes. Keep elbows tucked at 45 degrees. Touch chest to ground and press.',
                videoYtId: 'r7iO_R99I3U',
                defaultSets: 3,
                defaultReps: '10 reps'
              },
              {
                id: 'bm_fri_std_rows',
                name: 'Dumbbell Rows',
                description: 'Control weight downward. Engage your latissimus dorsi (back) muscles during contraction.',
                videoYtId: 'I-7F-C8F1E0',
                defaultSets: 3,
                defaultReps: '12 reps'
              },
              {
                id: 'bm_fri_std_lunges',
                name: 'Alternating Reverse Lunges',
                description: 'Step backward alternately. Keeps focus on quad and hamstring fibers with minimal knee loading.',
                videoYtId: 'O_YAs7PZIDc',
                defaultSets: 3,
                defaultReps: '8 reps/leg'
              }
            ];

      case 'saturday':
        return [
          {
            id: 'bm_sat_cardio',
            name: 'Blood Circulation Soft Cardio',
            description: 'Very gentle cycling or conversational stroll to flush lactic waste from tissues and support healing.',
            videoYtId: '9X-G0754i7U',
            defaultSets: 1,
            defaultReps: '15-20 mins'
          }
        ];

      case 'sunday':
        return [
          {
            id: 'bm_sun_rest',
            name: 'Deep System Recovery',
            description: 'Reflect on strength improvements. Focus on quality deep sleep, hydration, and positive mindset.',
            videoYtId: '5DqTuWve9t8',
            defaultSets: 1,
            defaultReps: 'Full Rest'
          }
        ];

      default:
        return [];
    }
  } else {
    // Stay Healthy / General Fitness (default)
    switch (normalizedDay) {
      case 'monday':
        return [
          {
            id: 'sh_mon_catcow',
            name: 'Cat-Cow Flow',
            description: 'On hands and knees, cycle from arching spine (cow) to rounding spine (cat). Opens up spinal facet joints.',
            videoYtId: 'w_Vhp_C_bB0',
            defaultSets: 2,
            defaultReps: '10 cycles'
          },
          {
            id: 'sh_mon_birddog',
            name: 'Bird-Dog Stability',
            description: 'Extend opposite arm and leg. Improves cross-lateral deep spinal stabilizer strength.',
            videoYtId: 'wiFNA3Eq9_0',
            defaultSets: 3,
            defaultReps: '10 reps/side'
          },
          {
            id: 'sh_mon_squats',
            name: hasKneePain ? 'Wall Sits Isometric' : 'Bodyweight Squats',
            description: hasKneePain
              ? 'Hold standard 90 deg back on wall sit. No movement reduces friction stress.'
              : 'Descend to parallel, keep feet flat and chest open. Rebalances hip range.',
            videoYtId: hasKneePain ? 'y-wV4Hp9wg8' : 'gcNh17Ckjco',
            defaultSets: 3,
            defaultReps: hasKneePain ? '20s hold' : '10 reps'
          },
          {
            id: 'sh_mon_incline',
            name: 'Incline Push-Ups',
            description: 'Hands on bench or kitchen counter. Control downward, press away. Core tight.',
            videoYtId: 'P3m_Wpbc6jI',
            defaultSets: 3,
            defaultReps: '10 reps'
          }
        ];

      case 'tuesday':
        return [
          {
            id: 'sh_tue_mobility',
            name: 'Chest Openers & Posture Checks',
            description: 'Simple posture corrections, neck rolls, and shoulder stretches to offset daily screen time stress.',
            videoYtId: 'g_tea8ZNk5A',
            defaultSets: 1,
            defaultReps: '10 mins'
          }
        ];

      case 'wednesday':
        return [
          {
            id: 'sh_wed_cardio',
            name: 'Active Cardiovascular Exercise',
            description: 'Conversational pace training. Activates heart-lung circulation and increases mitochondrial density.',
            videoYtId: '9X-G0754i7U',
            defaultSets: 1,
            defaultReps: '30 mins'
          }
        ];

      case 'thursday':
        return [
          {
            id: 'sh_thu_mobility',
            name: 'Joint Lubrication Recovery Stretches',
            description: 'Focus on gentle wrist rolls, spinal twists, and ankle rotations to improve general mobility.',
            videoYtId: 'g_tea8ZNk5A',
            defaultSets: 1,
            defaultReps: 'Full Rest'
          }
        ];

      case 'friday':
        return [
          {
            id: 'sh_fri_single_leg',
            name: 'Single-Leg Stands (Balance)',
            description: 'Stand flat-footed. Raise one foot 2 inches off ground. Hold steady. Strengthens deep ankle stabilizers.',
            videoYtId: 'H_3-1A68U-U',
            defaultSets: 3,
            defaultReps: '30s/leg'
          },
          {
            id: 'sh_fri_deadbugs',
            name: 'Deadbug Core Control',
            description: 'Squeeze back into floor. Lower opposite limb with slow control. Safe abdominal wall development.',
            videoYtId: '4XLEnwUr1gE',
            defaultSets: 3,
            defaultReps: '10 reps/side'
          },
          {
            id: 'sh_fri_glute_bridges',
            name: 'Glute Bridges',
            description: 'Drive feet down, lift lower trunk. Counters tight hip flexors from sitting.',
            videoYtId: 'wPM8coae1vM',
            defaultSets: 3,
            defaultReps: '12 reps'
          },
          {
            id: 'sh_fri_pull_aparts',
            name: 'Band Pull-Aparts (or Towel Squeezes)',
            description: 'Pull resistance band apart across chest, squeezing shoulder blade rhomboids. Re-aligns shoulders.',
            videoYtId: 'X_Z8yit2LCI',
            defaultSets: 3,
            defaultReps: '12 reps'
          }
        ];

      case 'saturday':
        return [
          {
            id: 'sh_sat_hike',
            name: 'Fun Outdoor or Nature Walk',
            description: 'Walk in a park or trail. Uneven natural terrain improves joint stability and relieves mental fatigue.',
            videoYtId: 'kG_Qf_ObeH0',
            defaultSets: 1,
            defaultReps: '30-45 mins'
          }
        ];

      case 'sunday':
        return [
          {
            id: 'sh_sun_breathing',
            name: 'Diaphragmatic Deep Breathing',
            description: 'Spend 5 minutes quiet, focusing on deep nasal inhalation and prolonged mouth exhalation.',
            videoYtId: '5DqTuWve9t8',
            defaultSets: 1,
            defaultReps: '5 mins'
          }
        ];

      default:
        return [];
    }
  }
}
