import React, { useState, useRef, ChangeEvent, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Camera, ArrowRight, Upload, X, Loader2, Sparkles, AlertCircle, Heart, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './AuthContext';
import AuthPage from './AuthPage';
import { UserFormData } from '../types';

export default function CreatePlanPage() {
  const navigate = useNavigate();
  const { user, userState, generateAndSavePlan } = useAuth();

  // Form State
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('female');
  
  // Height options
  const [heightUnit, setHeightUnit] = useState<'cm' | 'ft-in'>('cm');
  const [heightCm, setHeightCm] = useState('');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('7');
  
  // Weight options
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lb'>('kg');
  const [currentWeightVal, setCurrentWeightVal] = useState('');
  const [targetWeightVal, setTargetWeightVal] = useState('');
  
  // Preferred Workout Style
  const [preferredWorkoutStyle, setPreferredWorkoutStyle] = useState<'Weight Training' | 'Cardio' | 'Aerobics' | 'HIIT' | 'Yoga' | 'Pilates' | 'Walking' | 'Home Workout' | 'Gym Workout' | 'Mixed Training'>('Weight Training');
  
  // Objectives & Habits
  const [fitnessGoal, setFitnessGoal] = useState<'Lose Weight' | 'Build Muscle' | 'Stay Healthy' | 'Improve Fitness'>('Lose Weight');
  const [activityLevel, setActivityLevel] = useState<'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active'>('Sedentary');
  const [healthConditions, setHealthConditions] = useState<string[]>([]);
  
  // Photo states (base64)
  const [photos, setPhotos] = useState<{ front?: string; side?: string; back?: string }>({});

  // Loading / Submit State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  // File inputs references
  const frontInputRef = useRef<HTMLInputElement>(null);
  const sideInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  // Pre-populate if user has an existing saved profile
  useEffect(() => {
    if (userState?.profile) {
      const p = userState.profile;
      setName(p.name || '');
      setDob(p.dob || '');
      setGender(p.gender || 'female');
      setHeightUnit(p.heightUnit || 'cm');
      if (p.heightUnit === 'cm') {
        setHeightCm(String(p.heightCm || ''));
      } else {
        setHeightFt(String(p.heightFt || '5'));
        setHeightIn(String(p.heightIn || '7'));
      }
      setWeightUnit(p.weightUnit || 'kg');
      setCurrentWeightVal(String(p.currentWeightVal || ''));
      setTargetWeightVal(String(p.targetWeightVal || ''));
      setPreferredWorkoutStyle(p.preferredWorkoutStyle || 'Weight Training');
      setFitnessGoal(p.fitnessGoal || 'Lose Weight');
      setActivityLevel(p.activityLevel || 'Sedentary');
      setHealthConditions(p.healthConditions || []);
      setPhotos(p.photos || {});
    }
  }, [userState]);

  // If not logged in, show AuthPage first
  if (!user) {
    return <AuthPage />;
  }

  const handleHealthCheckbox = (condition: string) => {
    setHealthConditions((prev) =>
      prev.includes(condition)
        ? prev.filter((item) => item !== condition)
        : [...prev, condition]
    );
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>, view: 'front' | 'side' | 'back') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos((prev) => ({
          ...prev,
          [view]: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (view: 'front' | 'side' | 'back', e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotos((prev) => {
      const copy = { ...prev };
      delete copy[view];
      return copy;
    });
  };

  // Age calculation helper
  const calculateAge = (dobString: string): number => {
    if (!dobString) return 0;
    const birthDate = new Date(dobString);
    const today = new Date();
    let computedAge = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      computedAge--;
    }
    return computedAge;
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Form validations
    // 1. Name validation
    if (!name || !name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }

    // 2. Age (via Date of Birth) validation
    if (!dob) {
      setErrorMsg('Please select your Date of Birth.');
      return;
    }

    const calculatedAge = calculateAge(dob);
    if (isNaN(calculatedAge) || calculatedAge <= 0) {
      setErrorMsg(`Please check your Date of Birth. Calculated age (${calculatedAge}) must be a positive number.`);
      return;
    }

    if (calculatedAge < 12 || calculatedAge > 120) {
      setErrorMsg(`Please check your Date of Birth. Age must be between 12 and 120 years. Current age: ${calculatedAge}`);
      return;
    }

    // 3. Gender validation
    if (!gender) {
      setErrorMsg('Please select your biological sex/gender.');
      return;
    }
    const validGenders = ['female', 'male', 'other'];
    if (!validGenders.includes(gender)) {
      setErrorMsg('Selected gender option is invalid.');
      return;
    }

    // 4. Height calculation and positive validations
    let finalHeightCm = 0;
    if (heightUnit === 'cm') {
      if (!heightCm || !heightCm.trim()) {
        setErrorMsg('Please enter your height.');
        return;
      }
      finalHeightCm = parseFloat(heightCm);
      if (isNaN(finalHeightCm) || finalHeightCm <= 0) {
        setErrorMsg('Height must be a positive number.');
        return;
      }
      if (finalHeightCm < 50 || finalHeightCm > 280) {
        setErrorMsg('Please enter a valid height in cm (50 - 280).');
        return;
      }
    } else {
      if (!heightFt || !heightIn) {
        setErrorMsg('Please select both Feet and Inches for height.');
        return;
      }
      const ft = parseInt(heightFt, 10);
      const inch = parseInt(heightIn, 10);
      if (isNaN(ft) || ft <= 0 || isNaN(inch) || inch < 0 || inch > 11) {
        setErrorMsg('Height in Feet + Inches must contain positive numbers.');
        return;
      }
      // Convert ft + inches to cm
      finalHeightCm = Math.round((ft * 12 + inch) * 2.54);
      if (finalHeightCm <= 0) {
        setErrorMsg('Height must be a positive number.');
        return;
      }
    }

    // 5. Weight calculations and positive validations
    if (!currentWeightVal || !currentWeightVal.trim()) {
      setErrorMsg('Please enter your current weight.');
      return;
    }
    if (!targetWeightVal || !targetWeightVal.trim()) {
      setErrorMsg('Please enter your target weight.');
      return;
    }

    const curWVal = parseFloat(currentWeightVal);
    const tarWVal = parseFloat(targetWeightVal);
    
    if (isNaN(curWVal) || curWVal <= 0) {
      setErrorMsg('Current weight must be a positive number.');
      return;
    }
    if (isNaN(tarWVal) || tarWVal <= 0) {
      setErrorMsg('Target weight must be a positive number.');
      return;
    }

    const maxWeight = weightUnit === 'kg' ? 500 : 1100;
    const minWeight = weightUnit === 'kg' ? 20 : 40;
    if (curWVal < minWeight || curWVal > maxWeight) {
      setErrorMsg(`Please check your current weight. It must be between ${minWeight} and ${maxWeight} ${weightUnit}.`);
      return;
    }
    if (tarWVal < minWeight || tarWVal > maxWeight) {
      setErrorMsg(`Please check your target weight. It must be between ${minWeight} and ${maxWeight} ${weightUnit}.`);
      return;
    }

    // 6. Selected fitness goal validation
    const validFitnessGoals = ['Lose Weight', 'Build Muscle', 'Stay Healthy', 'Improve Fitness'];
    if (!validFitnessGoals.includes(fitnessGoal)) {
      setErrorMsg('Selected fitness goal option is invalid.');
      return;
    }

    // 7. Selected activity level validation
    const validActivityLevels = ['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active'];
    if (!validActivityLevels.includes(activityLevel)) {
      setErrorMsg('Selected activity level option is invalid.');
      return;
    }

    // Convert to kg for BMR calculation if entered in lbs
    const curWKg = weightUnit === 'kg' ? curWVal : Math.round(curWVal * 0.45359237);
    const tarWKg = weightUnit === 'kg' ? tarWVal : Math.round(tarWVal * 0.45359237);

    // Save and Generate Flow
    const formData: UserFormData = {
      name: name.trim(),
      dob,
      age: calculatedAge,
      gender,
      heightUnit,
      heightCm: finalHeightCm,
      heightFt: heightUnit === 'ft-in' ? parseInt(heightFt, 10) : undefined,
      heightIn: heightUnit === 'ft-in' ? parseInt(heightIn, 10) : undefined,
      weightUnit,
      currentWeightVal: curWVal,
      targetWeightVal: tarWVal,
      currentWeight: curWKg,
      targetWeight: tarWKg,
      preferredWorkoutStyle,
      fitnessGoal,
      activityLevel,
      healthConditions,
      photos
    };

    setIsGenerating(true);
    setGenerationStep(0);

    const steps = [
      'Extracting profile metrics...',
      'Running metabolic rate (BMR) calibrations...',
      'Compiling custom workouts schedule...',
      'Formulating clean macronutrient guides...',
      'Verifying health limits and safety checkpoints...',
      'Securing persistent data in cloud database...',
    ];

    let current = 0;
    const interval = setInterval(async () => {
      current += 1;
      if (current < steps.length) {
        setGenerationStep(current);
      } else {
        clearInterval(interval);
        try {
          // Generate plan and save in Firestore
          await generateAndSavePlan(formData);
          setIsGenerating(false);
          navigate({ to: '/my-plan' });
        } catch (err: any) {
          console.error(err);
          setErrorMsg(err.message || 'Failed to save plan to Firebase. Please try again.');
          setIsGenerating(false);
        }
      }
    }, 550); // total 3.3 seconds
  };

  return (
    <div className="bg-white min-h-screen py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {!isGenerating ? (
            <motion.div
              key="form-step"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              {/* Step Title & Progress */}
              <div className="flex flex-col items-center text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#2ECC71] bg-emerald-50 px-3 py-1 rounded-full">
                  Blueprint Design Portal
                </span>
                <h1 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  {userState?.profile ? 'Refine Your Blueprint' : "Let's design your blueprint"}
                </h1>
                <p className="mt-2 text-sm text-gray-500 max-w-lg">
                  Provide your dimensions and goals below. Your data is securely saved in your personal cloud account.
                </p>
                
                {/* Visual Progress Bar */}
                <div className="w-full max-w-xs bg-gray-100 h-1.5 rounded-full mt-6 overflow-hidden">
                  <div className="bg-[#2ECC71] h-full w-full rounded-full" />
                </div>
              </div>

              {errorMsg && (
                <div className="mb-6 rounded-2xl bg-red-50 p-4 border border-red-100 flex items-start gap-3 text-sm text-red-800">
                  <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
                  <div>
                    <span className="font-semibold">Unable to generate plan:</span> {errorMsg}
                  </div>
                </div>
              )}

              <form onSubmit={handleGenerate} className="space-y-8">
                {/* Photo Upload Section */}
                <div className="rounded-3xl bg-[#F9F9F9] border border-gray-100 p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-2">
                    <Camera className="h-5 w-5 text-[#2ECC71]" />
                    <h3 className="text-lg font-bold text-gray-900">1. Body Alignments (Optional)</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-6">
                    Add clear views to analyze frame structure. Photos are securely stored in your personal profile.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Front View */}
                    <div
                      onClick={() => frontInputRef.current?.click()}
                      className={`relative aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all ${
                        photos.front
                          ? 'border-emerald-200 bg-emerald-50/20'
                          : 'border-gray-200 bg-white hover:border-[#2ECC71] hover:bg-emerald-50/5'
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        ref={frontInputRef}
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e, 'front')}
                      />
                      {photos.front ? (
                        <>
                          <img
                            src={photos.front}
                            alt="Front View Preview"
                            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={(e) => removePhoto('front', e)}
                            className="absolute top-2 right-2 p-1 bg-white/90 rounded-full hover:bg-white text-gray-600 hover:text-red-500 shadow-sm"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Upload className="h-6 w-6 text-gray-400 mb-2" />
                          <span className="text-sm font-semibold text-gray-700">Front View</span>
                          <span className="text-[10px] text-gray-400 mt-1">Select / Drag</span>
                        </>
                      )}
                    </div>

                    {/* Side View */}
                    <div
                      onClick={() => sideInputRef.current?.click()}
                      className={`relative aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all ${
                        photos.side
                          ? 'border-emerald-200 bg-emerald-50/20'
                          : 'border-gray-200 bg-white hover:border-[#2ECC71] hover:bg-emerald-50/5'
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        ref={sideInputRef}
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e, 'side')}
                      />
                      {photos.side ? (
                        <>
                          <img
                            src={photos.side}
                            alt="Side View Preview"
                            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={(e) => removePhoto('side', e)}
                            className="absolute top-2 right-2 p-1 bg-white/90 rounded-full hover:bg-white text-gray-600 hover:text-red-500 shadow-sm"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Upload className="h-6 w-6 text-gray-400 mb-2" />
                          <span className="text-sm font-semibold text-gray-700">Side View</span>
                          <span className="text-[10px] text-gray-400 mt-1">Select / Drag</span>
                        </>
                      )}
                    </div>

                    {/* Back View */}
                    <div
                      onClick={() => backInputRef.current?.click()}
                      className={`relative aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all ${
                        photos.back
                          ? 'border-emerald-200 bg-emerald-50/20'
                          : 'border-gray-200 bg-white hover:border-[#2ECC71] hover:bg-emerald-50/5'
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        ref={backInputRef}
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e, 'back')}
                      />
                      {photos.back ? (
                        <>
                          <img
                            src={photos.back}
                            alt="Back View Preview"
                            className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            type="button"
                            onClick={(e) => removePhoto('back', e)}
                            className="absolute top-2 right-2 p-1 bg-white/90 rounded-full hover:bg-white text-gray-600 hover:text-red-500 shadow-sm"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Upload className="h-6 w-6 text-gray-400 mb-2" />
                          <span className="text-sm font-semibold text-gray-700">Back View</span>
                          <span className="text-[10px] text-gray-400 mt-1">Select / Drag</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Demographics & Measurements */}
                <div className="rounded-3xl bg-[#F9F9F9] border border-gray-100 p-6 sm:p-8 space-y-6">
                  <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                    2. Core Dimensions
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aly"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#2ECC71] focus:outline-none"
                      />
                    </div>

                    {/* Date of Birth (DOB) */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 transition-all focus:border-[#2ECC71] focus:outline-none"
                      />
                      {dob && (
                        <p className="text-[10px] text-gray-400 mt-1 font-semibold">
                          Calculated Age: {calculateAge(dob)} years old
                        </p>
                      )}
                    </div>

                    {/* Gender Selector */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        Biological Sex
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['female', 'male', 'other'].map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setGender(item)}
                            className={`h-11 rounded-xl text-xs font-semibold uppercase tracking-wider border transition-all ${
                              gender === item
                                ? 'bg-[#2ECC71] border-[#2ECC71] text-white shadow-md shadow-emerald-500/15'
                                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Height input with Selector */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                          Height
                        </label>
                        <div className="flex bg-gray-150 p-0.5 rounded-lg border border-gray-200 text-[10px]">
                          <button
                            type="button"
                            onClick={() => setHeightUnit('cm')}
                            className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                              heightUnit === 'cm' ? 'bg-white text-[#2ECC71] shadow-sm' : 'text-gray-500'
                            }`}
                          >
                            cm
                          </button>
                          <button
                            type="button"
                            onClick={() => setHeightUnit('ft-in')}
                            className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                              heightUnit === 'ft-in' ? 'bg-white text-[#2ECC71] shadow-sm' : 'text-gray-500'
                            }`}
                          >
                            ft / in
                          </button>
                        </div>
                      </div>

                      {heightUnit === 'cm' ? (
                        <input
                          type="number"
                          required
                          min="100"
                          max="250"
                          placeholder="e.g. 175"
                          value={heightCm}
                          onChange={(e) => setHeightCm(e.target.value)}
                          className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#2ECC71] focus:outline-none"
                        />
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={heightFt}
                            onChange={(e) => setHeightFt(e.target.value)}
                            className="h-11 px-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:border-[#2ECC71] focus:outline-none"
                          >
                            {['3','4','5','6','7','8'].map(f => (
                              <option key={f} value={f}>{f} ft</option>
                            ))}
                          </select>
                          <select
                            value={heightIn}
                            onChange={(e) => setHeightIn(e.target.value)}
                            className="h-11 px-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:border-[#2ECC71] focus:outline-none"
                          >
                            {['0','1','2','3','4','5','6','7','8','9','10','11'].map(i => (
                              <option key={i} value={i}>{i} in</option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Current Weight with Unit Selector */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                          Current Weight
                        </label>
                        <div className="flex bg-gray-150 p-0.5 rounded-lg border border-gray-200 text-[10px]">
                          <button
                            type="button"
                            onClick={() => setWeightUnit('kg')}
                            className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                              weightUnit === 'kg' ? 'bg-white text-[#2ECC71] shadow-sm' : 'text-gray-500'
                            }`}
                          >
                            kg
                          </button>
                          <button
                            type="button"
                            onClick={() => setWeightUnit('lb')}
                            className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                              weightUnit === 'lb' ? 'bg-white text-[#2ECC71] shadow-sm' : 'text-gray-500'
                            }`}
                          >
                            lb
                          </button>
                        </div>
                      </div>
                      <input
                        type="number"
                        required
                        step="0.1"
                        placeholder={`e.g. ${weightUnit === 'kg' ? '80' : '175'}`}
                        value={currentWeightVal}
                        onChange={(e) => setCurrentWeightVal(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#2ECC71] focus:outline-none"
                      />
                    </div>

                    {/* Target Weight */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        Target Weight ({weightUnit})
                      </label>
                      <input
                        type="number"
                        required
                        step="0.1"
                        placeholder={`e.g. ${weightUnit === 'kg' ? '72' : '155'}`}
                        value={targetWeightVal}
                        onChange={(e) => setTargetWeightVal(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 transition-all focus:border-[#2ECC71] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Workout Preference Selector */}
                <div className="rounded-3xl bg-[#F9F9F9] border border-gray-100 p-6 sm:p-8 space-y-6">
                  <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                    3. Workout Style Preference
                  </h3>
                  <p className="text-xs text-gray-400">
                    Select your preferred workout routine. Our AI models will customize the daily sets, cardio pacing, and safety thresholds to align with this style.
                  </p>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {[
                      'Weight Training',
                      'Cardio',
                      'Aerobics',
                      'HIIT',
                      'Yoga',
                      'Pilates',
                      'Walking',
                      'Home Workout',
                      'Gym Workout',
                      'Mixed Training'
                    ].map((style) => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setPreferredWorkoutStyle(style as any)}
                        className={`h-11 rounded-xl text-xs font-bold transition-all border ${
                          preferredWorkoutStyle === style
                            ? 'bg-[#2ECC71] border-[#2ECC71] text-white shadow-md shadow-emerald-500/10'
                            : 'bg-white border-gray-150 text-gray-600 hover:bg-gray-50/50'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Goals & Habits */}
                <div className="rounded-3xl bg-[#F9F9F9] border border-gray-100 p-6 sm:p-8 space-y-6">
                  <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">
                    4. Aspirations & Lifestyle
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Goal Selector */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        Fitness Objective
                      </label>
                      <select
                        value={fitnessGoal}
                        onChange={(e) => setFitnessGoal(e.target.value as any)}
                        className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:border-[#2ECC71] focus:outline-none"
                      >
                        <option value="Lose Weight">Lose Weight</option>
                        <option value="Build Muscle">Build Muscle</option>
                        <option value="Stay Healthy">Stay Healthy</option>
                        <option value="Improve Fitness">Improve Fitness</option>
                      </select>
                    </div>

                    {/* Activity Level Selector */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        Current Activity Level
                      </label>
                      <select
                        value={activityLevel}
                        onChange={(e) => setActivityLevel(e.target.value as any)}
                        className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:border-[#2ECC71] focus:outline-none"
                      >
                        <option value="Sedentary">Sedentary (desk work, no active exercise)</option>
                        <option value="Lightly Active">Lightly Active (active 1-3 days/week)</option>
                        <option value="Moderately Active">Moderately Active (active 3-5 days/week)</option>
                        <option value="Very Active">Very Active (strenuous physical workout daily)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Health & Safety Bounds */}
                <div className="rounded-3xl bg-[#F9F9F9] border border-gray-100 p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                    <Heart className="h-5 w-5 text-red-500 animate-pulse" />
                    <h3 className="text-lg font-bold text-gray-900">5. Safety & Joint Conditions</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-4">
                    Check any that apply. We adapt calculations and substitute exercise variations to ensure maximum safety.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      'High Blood Pressure',
                      'Diabetes',
                      'High Cholesterol',
                      'Thyroid Condition',
                      'Knee Pain',
                      'Other',
                    ].map((condition) => (
                      <label
                        key={condition}
                        className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                          healthConditions.includes(condition)
                            ? 'bg-red-50/30 border-red-200 text-gray-800 font-semibold'
                            : 'bg-white border-gray-150 text-gray-600 hover:bg-gray-50/50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={healthConditions.includes(condition)}
                          onChange={() => handleHealthCheckbox(condition)}
                          className="h-4 w-4 rounded border-gray-300 text-red-500 focus:ring-red-400"
                        />
                        <span>{condition}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    className="inline-flex h-13 w-full sm:w-auto min-w-[280px] items-center justify-center gap-2 rounded-2xl bg-[#2ECC71] px-8 text-base font-bold text-white shadow-xl shadow-emerald-500/20 transition-all hover:bg-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/30 active:scale-[0.98]"
                  >
                    Generate My AI Plan
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <p className="text-[10px] text-gray-400 mt-3">
                    By generating your plan, you agree that FitLens calculations are for educational purposes and do not substitute professional medical guidance.
                  </p>
                </div>
              </form>
            </motion.div>
          ) : (
            /* Premium Loading Indicator */
            <motion.div
              key="loading-step"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="relative flex items-center justify-center mb-8">
                {/* Spinning loader outer */}
                <Loader2 className="h-20 w-20 animate-spin text-[#2ECC71] stroke-[1.5]" />
                {/* Sparkles icon inside */}
                <div className="absolute flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#2ECC71]">
                  <Sparkles className="h-5 w-5 animate-pulse" />
                </div>
              </div>

              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#2ECC71]">
                Processing Blueprint
              </span>

              <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-gray-900">
                FitLens AI is designing your plan...
              </h2>

              {/* Progress Stepper indicator */}
              <div className="mt-10 max-w-md w-full border border-gray-150 rounded-2xl p-6 bg-gray-50/50 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-100">
                  <motion.div
                    className="h-full bg-[#2ECC71]"
                    initial={{ width: '0%' }}
                    animate={{ width: `${((generationStep + 1) / 6) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                
                <div className="space-y-4 text-left">
                  {[
                    'Extracting profile metrics...',
                    'Running metabolic rate (BMR) calibrations...',
                    'Compiling custom workouts schedule...',
                    'Formulating clean macronutrient guides...',
                    'Verifying health limits and safety checkpoints...',
                    'Securing persistent data in cloud database...',
                  ].map((label, idx) => {
                    const isDone = idx < generationStep;
                    const isActive = idx === generationStep;
                    
                    return (
                      <div
                        key={label}
                        className={`flex items-center gap-3 transition-opacity duration-300 ${
                          isDone ? 'opacity-100 text-emerald-700 font-medium' : isActive ? 'opacity-100 text-gray-900 font-bold' : 'opacity-30 text-gray-400'
                        }`}
                      >
                        <div className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-sans ${
                          isDone ? 'bg-[#2ECC71] text-white' : isActive ? 'border-2 border-[#2ECC71] text-[#2ECC71] animate-pulse' : 'border border-gray-300'
                        }`}>
                          {isDone ? '✓' : idx + 1}
                        </div>
                        <span className="text-xs sm:text-sm">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
