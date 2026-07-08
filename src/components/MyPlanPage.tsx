import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { 
  Flame, 
  Droplet, 
  Calendar, 
  UtensilsCrossed, 
  ArrowLeft, 
  CheckCircle, 
  Sparkles, 
  Camera, 
  Share2, 
  Activity, 
  TrendingDown,
  TrendingUp,
  ChevronRight,
  Plus,
  Trash2,
  Save,
  Dumbbell,
  Video,
  History,
  Check,
  Scale,
  CalendarCheck2,
  Clock,
  Heart,
  AlertCircle,
  HelpCircle,
  Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './AuthContext';
import { Exercise, DayMealPlan, WorkoutDay, DayTrainingLog, ExerciseLog, SetLog, MealPlanItem } from '../types';

function InteractiveVideoPlayer({ videoYtId, exerciseName }: { videoYtId: string; exerciseName: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${videoYtId}/hqdefault.jpg`;

  if (!videoYtId) {
    return (
      <div className="w-full aspect-video bg-gray-50 rounded-2xl flex flex-col items-center justify-center text-center p-6 border border-gray-100">
        <AlertCircle className="h-6 w-6 text-gray-400 mb-2" />
        <p className="text-xs text-gray-500">No video guide available for this exercise.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-gray-900 border border-gray-100 group shadow-md">
      {!isPlaying ? (
        <div 
          className="absolute inset-0 cursor-pointer flex flex-col items-center justify-center" 
          onClick={() => setIsPlaying(true)}
        >
          {/* Thumbnail */}
          <img
            src={thumbnailUrl}
            alt={`${exerciseName} Tutorial Thumbnail`}
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
          
          {/* Pulse Play Button */}
          <div className="relative z-10 h-14 w-14 rounded-full bg-[#2ECC71] text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-110 active:scale-95 transition-all">
            <svg className="h-6 w-6 fill-current ml-1" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="relative z-10 text-[10px] font-bold text-white uppercase tracking-wider mt-3 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
            Watch Tutorial Video
          </span>
        </div>
      ) : (
        <iframe
          src={`https://www.youtube.com/embed/${videoYtId}?autoplay=1`}
          title={`${exerciseName} Video Guide`}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="no-referrer"
        />
      )}
      
      {/* External Direct Watch Link */}
      <div className="absolute bottom-2.5 right-2.5 z-20">
        <a
          href={`https://www.youtube.com/watch?v=${videoYtId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-bold text-white bg-black/75 hover:bg-[#EA4335] px-2.5 py-1 rounded-lg backdrop-blur-md transition-colors flex items-center gap-1 shadow-sm"
        >
          Watch on YouTube ↗
        </a>
      </div>
    </div>
  );
}

export default function MyPlanPage() {
  const { user, userState, saveUserStateInDB, generateAndSavePlan } = useAuth();
  const navigate = useNavigate();

  // Route protection
  useEffect(() => {
    if (!user) {
      navigate({ to: '/create-plan' });
    }
  }, [user, navigate]);

  const [activeTab, setActiveTab] = useState<'overview' | 'nutrition' | 'workouts'>('overview');
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  
  // Weight Log Form State
  const [logWeightInput, setLogWeightInput] = useState('');
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  if (!user || !userState || !userState.profile || !userState.workoutPlan) {
    return (
      <div className="bg-white min-h-[85vh] py-20 flex flex-col items-center justify-center text-center px-4">
        <div className="h-16 w-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-[#2ECC71] mb-6">
          <Activity className="h-8 w-8 animate-pulse" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900">No Blueprint Plan Found</h2>
        <p className="mt-2 text-sm text-gray-500 max-w-sm">
          Please fill out your biological measurements and goals first to let the FitLens AI compute your plan.
        </p>
        <Link
          to="/create-plan"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-xl bg-[#2ECC71] px-6 text-sm font-semibold text-white shadow-md shadow-emerald-500/10 hover:bg-emerald-500 transition-colors"
        >
          Build My Plan Now
        </Link>
      </div>
    );
  }

  const { profile, workoutPlan, workoutLogs, completedDays, weightProgress } = userState;
  const currentDayPlan = workoutPlan.workoutSchedule.find(d => d.day === selectedDay);
  const currentDayMeal = workoutPlan.mealPlan.find(d => d.day === selectedDay);

  // BMI calculations
  const heightM = profile.heightCm / 100;
  const bmi = parseFloat((profile.currentWeight / (heightM * heightM)).toFixed(1));
  
  let bmiCategory = 'Healthy';
  let bmiColor = 'text-emerald-500 bg-emerald-50 border-emerald-100';
  if (bmi < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = 'text-amber-500 bg-amber-50 border-amber-100';
  } else if (bmi >= 25 && bmi < 30) {
    bmiCategory = 'Overweight';
    bmiColor = 'text-amber-500 bg-amber-50 border-amber-100';
  } else if (bmi >= 30) {
    bmiCategory = 'Obese';
    bmiColor = 'text-red-500 bg-red-50 border-red-100';
  }

  // Weight Progress Logging
  const handleLogWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    const newWeightVal = parseFloat(logWeightInput);
    if (isNaN(newWeightVal) || newWeightVal < 20 || newWeightVal > 500) {
      alert('Please enter a valid weight.');
      return;
    }

    setSaveStatus('Saving...');
    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const updatedProgress = [...(weightProgress || [])];
      
      // Update or push weight log for today
      const existingIdx = updatedProgress.findIndex(p => p.date === todayStr);
      if (existingIdx >= 0) {
        updatedProgress[existingIdx].weight = newWeightVal;
      } else {
        updatedProgress.push({
          weight: newWeightVal,
          weightUnit: profile.weightUnit,
          date: todayStr
        });
      }

      // Convert to kg for BMR calculations
      const newWeightKg = profile.weightUnit === 'kg' ? newWeightVal : Math.round(newWeightVal * 0.45359237);

      const updatedProfile = {
        ...profile,
        currentWeightVal: newWeightVal,
        currentWeight: newWeightKg
      };

      // Recompute plan based on updated current weight!
      
      await saveUserStateInDB({
        profile: updatedProfile,
        weightProgress: updatedProgress
      });

      // Show toast / status success
      setSaveStatus('Logged successfully!');
      setLogWeightInput('');
      setTimeout(() => setSaveStatus(null), 2500);
    } catch (err) {
      console.error(err);
      setSaveStatus('Failed to save.');
    }
  };

  // Workout Tracker Logic
  const handleSetChange = async (exerciseId: string, setIdx: number, field: keyof SetLog, val: string) => {
    const updatedLogs = { ...workoutLogs };
    const dayLog = updatedLogs[selectedDay];
    if (dayLog) {
      const exLog = dayLog.exercises.find(e => e.exerciseId === exerciseId);
      if (exLog && exLog.sets[setIdx]) {
        exLog.sets[setIdx][field] = val;
      }
    }
    await saveUserStateInDB({ workoutLogs: updatedLogs });
  };

  const toggleExerciseComplete = async (exerciseId: string) => {
    const updatedLogs = { ...workoutLogs };
    const dayLog = updatedLogs[selectedDay];
    if (dayLog) {
      const exLog = dayLog.exercises.find(e => e.exerciseId === exerciseId);
      if (exLog) {
        exLog.completed = !exLog.completed;
      }
    }
    await saveUserStateInDB({ workoutLogs: updatedLogs });
  };

  const addSetToExercise = async (exerciseId: string) => {
    const updatedLogs = { ...workoutLogs };
    const dayLog = updatedLogs[selectedDay];
    if (dayLog) {
      const exLog = dayLog.exercises.find(e => e.exerciseId === exerciseId);
      if (exLog) {
        exLog.sets.push({ weight: '', reps: '10' });
      }
    }
    await saveUserStateInDB({ workoutLogs: updatedLogs });
  };

  const removeSetFromExercise = async (exerciseId: string, setIdx: number) => {
    const updatedLogs = { ...workoutLogs };
    const dayLog = updatedLogs[selectedDay];
    if (dayLog) {
      const exLog = dayLog.exercises.find(e => e.exerciseId === exerciseId);
      if (exLog && exLog.sets.length > 1) {
        exLog.sets.splice(setIdx, 1);
      }
    }
    await saveUserStateInDB({ workoutLogs: updatedLogs });
  };

  const toggleDayGoalComplete = async () => {
    const nextCompleted = completedDays.includes(selectedDay)
      ? completedDays.filter(d => d !== selectedDay)
      : [...completedDays, selectedDay];
    await saveUserStateInDB({ completedDays: nextCompleted });
  };

  const loggedExercisesForDay = workoutLogs[selectedDay]?.exercises || [];

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Hello, {profile.name}!
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Your customized plan with <span className="font-semibold text-emerald-600">{profile.preferredWorkoutStyle}</span> training and structured nutrition is live.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/create-plan"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-white border border-gray-200 px-4 text-xs font-bold text-gray-700 shadow-sm hover:bg-gray-50 transition-all active:scale-[0.98]"
            >
              Update Measurements
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8">
        {/* Dashboard Tabs */}
        <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-150 max-w-lg mb-8">
          {[
            { id: 'overview', label: 'Dashboard' },
            { id: 'workouts', label: 'Workout Plan' },
            { id: 'nutrition', label: 'Meal blueprint' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 h-9 rounded-lg text-xs font-bold transition-all uppercase tracking-wider ${
                activeTab === tab.id
                  ? 'bg-white text-[#2ECC71] shadow-sm font-extrabold border border-gray-100'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* --- TAB CONTENT --- */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Top Row: Core Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Daily Calories */}
                <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm relative overflow-hidden">
                  <div className="absolute right-3 top-3 h-8 w-8 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center">
                    <Flame className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Calorie Target</span>
                  <p className="text-2xl font-extrabold text-gray-900 mt-1">{workoutPlan.dailyCalories}</p>
                  <span className="text-[10px] text-gray-400 mt-0.5 block">kcal / day</span>
                </div>

                {/* Water Goal */}
                <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm relative overflow-hidden">
                  <div className="absolute right-3 top-3 h-8 w-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
                    <Droplet className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Water Goal</span>
                  <p className="text-2xl font-extrabold text-gray-900 mt-1">{workoutPlan.waterGoalLiters} L</p>
                  <span className="text-[10px] text-gray-400 mt-0.5 block">8-10 glass equivalent</span>
                </div>

                {/* BMI Status */}
                <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm relative overflow-hidden">
                  <div className="absolute right-3 top-3 h-8 w-8 rounded-lg bg-emerald-50 text-[#2ECC71] flex items-center justify-center">
                    <Scale className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">BMI Level</span>
                  <p className="text-2xl font-extrabold text-gray-900 mt-1">{bmi}</p>
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${bmiColor} mt-1 inline-block`}>
                    {bmiCategory}
                  </span>
                </div>

                {/* Weekly Streak */}
                <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm relative overflow-hidden">
                  <div className="absolute right-3 top-3 h-8 w-8 rounded-lg bg-purple-50 text-purple-500 flex items-center justify-center">
                    <CalendarCheck2 className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">Completed Days</span>
                  <p className="text-2xl font-extrabold text-gray-900 mt-1">{completedDays.length}</p>
                  <span className="text-[10px] text-gray-400 mt-0.5 block">out of 7 days</span>
                </div>
              </div>

              {/* Middle Row: Motivation Message Banner */}
              <div className="bg-[#2ECC71]/5 border border-[#2ECC71]/15 p-5 sm:p-6 rounded-3xl flex items-start gap-4">
                <div className="h-10 w-10 bg-[#2ECC71]/15 text-[#2ECC71] flex items-center justify-center rounded-xl shrink-0 mt-0.5">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider font-sans">AI Coach Daily Motivation</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">{workoutPlan.motivationalMessage}</p>
                </div>
              </div>

              {/* Bottom Layout: Calendar Progress & Weight Logger */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 7-Day Calendar Checklist */}
                <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-[#2ECC71]" />
                      Weekly Progress Calendar
                    </h3>
                    <span className="text-xs font-semibold text-[#2ECC71] bg-emerald-50 px-2.5 py-1 rounded-lg">
                      {Math.round((completedDays.length / 7) * 100)}% Complete
                    </span>
                  </div>

                  <div className="space-y-3">
                    {workoutPlan.workoutSchedule.map((item) => {
                      const isFinished = completedDays.includes(item.day);
                      return (
                        <div
                          key={item.day}
                          className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                            isFinished
                              ? 'bg-emerald-50/10 border-emerald-100'
                              : 'bg-white border-gray-150 hover:bg-gray-50/30'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <button
                              onClick={async () => {
                                const next = completedDays.includes(item.day)
                                  ? completedDays.filter(d => d !== item.day)
                                  : [...completedDays, item.day];
                                await saveUserStateInDB({ completedDays: next });
                              }}
                              className={`h-5 w-5 rounded-full flex items-center justify-center border transition-all ${
                                isFinished
                                  ? 'bg-[#2ECC71] border-[#2ECC71] text-white'
                                  : 'border-gray-300 hover:border-[#2ECC71] bg-white'
                              }`}
                            >
                              {isFinished && <Check className="h-3 w-3 stroke-[3]" />}
                            </button>
                            <div>
                              <span className="text-sm font-bold text-gray-800">{item.day}</span>
                              <span className="text-xs text-gray-400 block mt-0.5">{item.activity}</span>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => {
                              setSelectedDay(item.day);
                              setActiveTab(item.type === 'rest' ? 'overview' : 'workouts');
                            }}
                            className="text-xs font-bold text-gray-400 hover:text-[#2ECC71] flex items-center gap-1"
                          >
                            View
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Weight Logger Widget */}
                <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-4">
                      <Scale className="h-5 w-5 text-[#2ECC71]" />
                      Weight Progress
                    </h3>

                    {/* Weight display numbers */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold text-gray-900">{profile.currentWeightVal}</span>
                      <span className="text-xs font-bold text-gray-400 uppercase">{profile.weightUnit}</span>
                      <span className="text-xs text-gray-400 ml-auto">Target: {profile.targetWeightVal} {profile.weightUnit}</span>
                    </div>

                    {/* Log weight form */}
                    <form onSubmit={handleLogWeight} className="space-y-3">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                        Log Current Weight
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          required
                          placeholder={`Enter weight in ${profile.weightUnit}`}
                          value={logWeightInput}
                          onChange={(e) => setLogWeightInput(e.target.value)}
                          className="w-full h-10 px-3 pr-20 text-xs rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#2ECC71]"
                        />
                        <button
                          type="submit"
                          className="absolute right-1 top-1 h-8 bg-[#2ECC71] hover:bg-emerald-500 text-white font-bold text-[10px] px-3.5 rounded-lg transition-colors"
                        >
                          Log Today
                        </button>
                      </div>
                      {saveStatus && (
                        <p className={`text-[10px] font-semibold ${saveStatus.includes('Failed') ? 'text-red-500' : 'text-[#2ECC71]'}`}>
                          {saveStatus}
                        </p>
                      )}
                    </form>
                  </div>

                  {/* Weight Log History */}
                  <div className="space-y-3 pt-4 border-t border-gray-100">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest font-mono">Weight History</span>
                    <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                      {weightProgress && weightProgress.length > 0 ? (
                        [...weightProgress].reverse().map((log, idx) => {
                          const prevLog = weightProgress[weightProgress.length - 2 - idx];
                          let diffIcon = null;
                          if (prevLog) {
                            if (log.weight < prevLog.weight) {
                              diffIcon = <TrendingDown className="h-3.5 w-3.5 text-emerald-500 shrink-0" />;
                            } else if (log.weight > prevLog.weight) {
                              diffIcon = <TrendingUp className="h-3.5 w-3.5 text-amber-500 shrink-0" />;
                            }
                          }
                          
                          return (
                            <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-gray-50/50 border border-gray-100">
                              <span className="text-gray-500">{log.date}</span>
                              <div className="flex items-center gap-1.5">
                                {diffIcon}
                                <span className="font-bold text-gray-800">{log.weight} {log.weightUnit}</span>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <p className="text-xs text-gray-400 italic">No weight history logged yet.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'workouts' && (
            <motion.div
              key="workouts-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Daily Calender Select Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {workoutPlan.workoutSchedule.map((item) => {
                  const isActive = selectedDay === item.day;
                  const isRest = item.type === 'rest';
                  return (
                    <button
                      key={item.day}
                      onClick={() => setSelectedDay(item.day)}
                      className={`py-2 px-1.5 rounded-xl border text-center transition-all ${
                        isActive
                          ? 'bg-[#2ECC71] border-[#2ECC71] text-white shadow-md shadow-emerald-500/10'
                          : 'bg-white border-gray-150 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-[10px] font-bold block uppercase tracking-wider">
                        {item.day.substring(0, 3)}
                      </span>
                      <span className={`text-[8px] font-mono block mt-0.5 ${isActive ? 'text-emerald-50' : isRest ? 'text-gray-400' : 'text-emerald-500'}`}>
                        {isRest ? 'Rest' : 'Active'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Day Workout Details */}
              {currentDayPlan && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Exercises list */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm relative overflow-hidden">
                      {/* Accent color tab */}
                      <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#2ECC71]" />
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4 mt-1">
                        <div>
                          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-md">
                            {currentDayPlan.workoutType} Plan
                          </span>
                          <h2 className="text-2xl font-extrabold text-gray-900 mt-2">
                            {currentDayPlan.activity}
                          </h2>
                          <p className="text-xs text-gray-400 mt-1">{currentDayPlan.details}</p>
                        </div>

                        {/* Track Day Completed */}
                        <button
                          onClick={toggleDayGoalComplete}
                          className={`h-11 px-5 rounded-xl text-xs font-bold transition-all border shrink-0 flex items-center justify-center gap-2 ${
                            completedDays.includes(selectedDay)
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <CheckCircle className="h-4.5 w-4.5" />
                          {completedDays.includes(selectedDay) ? 'Completed Day ✓' : 'Mark Day Completed'}
                        </button>
                      </div>

                      {/* Day Stats */}
                      <div className="grid grid-cols-3 gap-3 pt-2">
                        <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 text-center">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest font-mono">Duration</span>
                          <p className="text-sm font-bold text-gray-800 mt-1">{currentDayPlan.duration}</p>
                        </div>
                        <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 text-center">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest font-mono">Calories Burn</span>
                          <p className="text-sm font-bold text-gray-800 mt-1">{currentDayPlan.estimatedCaloriesBurned} kcal</p>
                        </div>
                        <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 text-center">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest font-mono">Difficulty</span>
                          <p className="text-sm font-bold text-gray-800 mt-1">{currentDayPlan.difficultyLevel}</p>
                        </div>
                      </div>
                    </div>

                    {/* Active exercises detail list */}
                    {currentDayPlan.exercises && currentDayPlan.exercises.length > 0 ? (
                      <div className="space-y-6">
                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 px-1">
                          <Dumbbell className="h-5 w-5 text-[#2ECC71]" />
                          Interactive Workout Guides ({currentDayPlan.exercises.length})
                        </h3>

                        {currentDayPlan.exercises.map((ex, idx) => {
                          const logEx = loggedExercisesForDay.find(e => e.exerciseId === ex.id);
                          const isFinished = logEx?.completed;
                          
                          return (
                            <div 
                              key={ex.id}
                              className={`bg-white border rounded-3xl p-6 sm:p-8 space-y-6 transition-all ${
                                isFinished ? 'border-emerald-200 bg-emerald-50/5' : 'border-gray-100 bg-white'
                              }`}
                            >
                              {/* Title, checkbox, and difficulty badge */}
                              <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
                                <div className="flex items-start gap-3">
                                  <button
                                    onClick={() => toggleExerciseComplete(ex.id)}
                                    className={`h-6 w-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                                      isFinished
                                        ? 'bg-[#2ECC71] border-[#2ECC71] text-white'
                                        : 'border-gray-300 hover:border-[#2ECC71] bg-white'
                                    }`}
                                  >
                                    {isFinished && <Check className="h-4 w-4 stroke-[3]" />}
                                  </button>
                                  <div>
                                    <h4 className={`text-base font-bold leading-tight ${isFinished ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                      {idx + 1}. {ex.name}
                                    </h4>
                                    <p className="text-xs text-gray-400 mt-1">Muscle Targets: {ex.muscleGroups.join(', ')}</p>
                                  </div>
                                </div>
                                <span className="text-[10px] font-bold text-[#2ECC71] bg-emerald-50 px-2 py-0.5 rounded-full uppercase shrink-0">
                                  {ex.duration}
                                </span>
                              </div>

                              {/* Split Layout: Description on Left, Interactive Video on Right */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                                <div className="space-y-4">
                                  <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                    <span className="font-bold text-gray-700 block mb-1 font-sans">Instructions:</span>
                                    {ex.description}
                                  </p>

                                  <div className="grid grid-cols-2 gap-3 text-xs">
                                    <div className="p-2.5 rounded-xl border border-gray-100 text-center">
                                      <span className="text-[9px] font-semibold text-gray-400 uppercase font-mono block">Sets</span>
                                      <span className="font-bold text-gray-800 mt-0.5 block">{ex.defaultSets}</span>
                                    </div>
                                    <div className="p-2.5 rounded-xl border border-gray-100 text-center">
                                      <span className="text-[9px] font-semibold text-gray-400 uppercase font-mono block">Reps</span>
                                      <span className="font-bold text-gray-800 mt-0.5 block">{ex.defaultReps}</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Video guide with play button/thumbnail */}
                                <InteractiveVideoPlayer videoYtId={ex.videoYtId} exerciseName={ex.name} />
                              </div>

                              {/* Real-time Set Weight/Reps Logger */}
                              <div className="bg-gray-50/50 border border-gray-100 p-4 sm:p-5 rounded-2xl space-y-3.5">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-gray-600 uppercase tracking-wider font-sans">Set Weight Tracker</span>
                                  <button
                                    onClick={() => addSetToExercise(ex.id)}
                                    className="text-[10px] font-bold text-[#2ECC71] hover:text-emerald-600 flex items-center gap-0.5 uppercase tracking-wider"
                                  >
                                    <Plus className="h-3 w-3" /> Add Set
                                  </button>
                                </div>

                                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                                  {logEx?.sets.map((setLog, setIdx) => (
                                    <div key={setIdx} className="flex items-center gap-3.5 text-xs bg-white p-2.5 rounded-xl border border-gray-100">
                                      <span className="font-bold text-gray-400 font-mono"># {setIdx + 1}</span>
                                      
                                      {/* Weight input */}
                                      <div className="flex-1 flex items-center gap-1.5 min-w-[80px]">
                                        <input
                                          type="text"
                                          placeholder="e.g. 15"
                                          value={setLog.weight}
                                          onChange={(e) => handleSetChange(ex.id, setIdx, 'weight', e.target.value)}
                                          className="w-full h-8 px-2 text-xs rounded-lg border border-gray-150 bg-white text-center focus:outline-none focus:border-[#2ECC71]"
                                        />
                                        <span className="text-[10px] font-bold text-gray-400 uppercase">{profile.weightUnit}</span>
                                      </div>

                                      {/* Reps input */}
                                      <div className="flex-1 flex items-center gap-1.5 min-w-[80px]">
                                        <input
                                          type="number"
                                          placeholder="e.g. 10"
                                          value={setLog.reps}
                                          onChange={(e) => handleSetChange(ex.id, setIdx, 'reps', e.target.value)}
                                          className="w-full h-8 px-2 text-xs rounded-lg border border-gray-150 bg-white text-center focus:outline-none focus:border-[#2ECC71]"
                                        />
                                        <span className="text-[10px] font-bold text-gray-400 uppercase">Reps</span>
                                      </div>

                                      {/* Delete set */}
                                      {logEx.sets.length > 1 && (
                                        <button
                                          onClick={() => removeSetFromExercise(ex.id, setIdx)}
                                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center flex flex-col items-center justify-center">
                        <Clock className="h-10 w-10 text-emerald-500 mb-4 stroke-[1.5]" />
                        <h4 className="text-base font-bold text-gray-900">Rest & Recharge Day</h4>
                        <p className="text-xs text-gray-500 max-w-sm mt-1.5 leading-relaxed">
                          Your body heals and builds strong fibers on rest days. Avoid high intensity resistance lifts. Hydrate and stretch instead.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Safety & Tips */}
                  <div className="space-y-6">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
                      <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                        <Heart className="h-4.5 w-4.5 text-red-500" />
                        Routine Safety Tips
                      </h3>
                      <ul className="space-y-2.5">
                        {currentDayPlan.safetyTips.map((tip, index) => (
                          <li key={index} className="flex gap-2 text-xs text-gray-500 leading-relaxed">
                            <span className="text-[#2ECC71] shrink-0 mt-0.5">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100/30 rounded-3xl p-6 sm:p-8 space-y-3 relative overflow-hidden">
                      <div className="absolute top-2 right-2 opacity-10">
                        <Sparkles className="h-16 w-16 text-[#2ECC71]" />
                      </div>
                      <h3 className="text-sm font-extrabold text-gray-900 tracking-wider uppercase font-sans">
                        Need Customizations?
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        If you experience joint discomfort or need custom substitutions, head back to your profile setup to modify your health options or change your workout style.
                      </p>
                      <Link
                        to="/create-plan"
                        className="text-xs font-bold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 pt-1"
                      >
                        Adjust Blueprint ↗
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'nutrition' && (
            <motion.div
              key="nutrition-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Daily Selection */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {workoutPlan.workoutSchedule.map((item) => (
                  <button
                    key={item.day}
                    onClick={() => setSelectedDay(item.day)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all ${
                      selectedDay === item.day
                        ? 'bg-[#2ECC71] border-[#2ECC71] text-white shadow-md'
                        : 'bg-white border-gray-150 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-[10px] font-bold block uppercase tracking-wider">
                      {item.day.substring(0, 3)}
                    </span>
                  </button>
                ))}
              </div>

              {/* Day Nutrition Plan layout */}
              {currentDayMeal && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Left Column: Meal Logs */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#2ECC71]" />
                      
                      <div className="border-b border-gray-100 pb-4 mt-1">
                        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-md">
                          Daily Fuel Diary
                        </span>
                        <h2 className="text-2xl font-extrabold text-gray-900 mt-2">
                          {selectedDay}'s Nutrition Blueprint
                        </h2>
                        <p className="text-xs text-gray-400 mt-1">
                          Calculated ratios scaled to achieve your fitness goal of <span className="font-semibold text-emerald-600">{profile.fitnessGoal}</span>.
                        </p>
                      </div>

                      {/* Day macro aggregates */}
                      <div className="grid grid-cols-4 gap-3">
                        <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 text-center">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest font-mono block">Calories</span>
                          <span className="text-sm font-extrabold text-gray-800 mt-0.5 block">{workoutPlan.dailyCalories} kcal</span>
                        </div>
                        <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 text-center">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest font-mono block">Protein</span>
                          <span className="text-sm font-extrabold text-gray-800 mt-0.5 block">{workoutPlan.proteinGrams}g</span>
                        </div>
                        <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 text-center">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest font-mono block">Carbs</span>
                          <span className="text-sm font-extrabold text-gray-800 mt-0.5 block">{workoutPlan.carbsGrams}g</span>
                        </div>
                        <div className="bg-gray-50/50 p-3 rounded-xl border border-gray-100 text-center">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest font-mono block">Fats</span>
                          <span className="text-sm font-extrabold text-gray-800 mt-0.5 block">{workoutPlan.fatsGrams}g</span>
                        </div>
                      </div>
                    </div>

                    {/* Meal item breakdowns */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 px-1">
                        <UtensilsCrossed className="h-5 w-5 text-[#2ECC71]" />
                        Meal Breakdowns (5-Meals Structured)
                      </h3>

                      {[
                        { key: 'breakfast', label: 'Breakfast' },
                        { key: 'morningSnack', label: 'Morning Snack' },
                        { key: 'lunch', label: 'Lunch' },
                        { key: 'afternoonSnack', label: 'Afternoon Snack' },
                        { key: 'dinner', label: 'Dinner' },
                      ].map(({ key, label }) => {
                        const meal = (currentDayMeal as any)[key] as MealPlanItem;
                        if (!meal) return null;

                        return (
                          <div key={key} className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-all">
                            <div className="space-y-2">
                              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded-full">
                                {label}
                              </span>
                              <h4 className="text-base font-bold text-gray-900 leading-tight">
                                {meal.name}
                              </h4>
                              <p className="text-xs text-gray-500 leading-relaxed max-w-lg">
                                {meal.description}
                              </p>
                            </div>

                            {/* Macro mini values */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 md:flex items-center gap-3 shrink-0">
                              <div className="p-2.5 rounded-xl border border-gray-100 text-center md:w-20">
                                <span className="text-[9px] font-semibold text-gray-400 uppercase block font-mono">Cal</span>
                                <span className="font-bold text-gray-800 text-xs mt-0.5 block">{meal.calories} kcal</span>
                              </div>
                              <div className="p-2.5 rounded-xl border border-gray-100 text-center md:w-16">
                                <span className="text-[9px] font-semibold text-gray-400 uppercase block font-mono">P</span>
                                <span className="font-bold text-gray-800 text-xs mt-0.5 block">{meal.protein}g</span>
                              </div>
                              <div className="p-2.5 rounded-xl border border-gray-100 text-center md:w-16">
                                <span className="text-[9px] font-semibold text-gray-400 uppercase block font-mono">C</span>
                                <span className="font-bold text-gray-800 text-xs mt-0.5 block">{meal.carbs}g</span>
                              </div>
                              <div className="p-2.5 rounded-xl border border-gray-100 text-center md:w-16">
                                <span className="text-[9px] font-semibold text-gray-400 uppercase block font-mono">F</span>
                                <span className="font-bold text-gray-800 text-xs mt-0.5 block">{meal.fat}g</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Nutrition Tips */}
                  <div className="space-y-6">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
                      <h3 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                        <UtensilsCrossed className="h-4.5 w-4.5 text-[#2ECC71]" />
                        Nutrition Advice
                      </h3>
                      <ul className="space-y-3">
                        {workoutPlan.nutritionTips.map((tip, index) => (
                          <li key={index} className="flex gap-2 text-xs text-gray-500 leading-relaxed">
                            <span className="text-[#2ECC71] shrink-0 mt-0.5">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100/30 rounded-3xl p-6 sm:p-8 space-y-3 relative overflow-hidden">
                      <div className="absolute top-2 right-2 opacity-10">
                        <Sparkles className="h-16 w-16 text-[#2ECC71]" />
                      </div>
                      <h3 className="text-sm font-extrabold text-gray-900 tracking-wider uppercase font-sans">
                        Aesthetic Proportions
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        For ultimate performance, drink 500ml of water right upon waking up and try to consume raw leafy greens with your primary meals.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
