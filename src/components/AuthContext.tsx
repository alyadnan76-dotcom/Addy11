import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  auth, 
  db, 
  googleProvider, 
  facebookProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { User, UserCredential } from 'firebase/auth';
import { UserSavedState, UserFormData, PersonalizedPlan, DayTrainingLog } from '../types';
import { calculatePersonalizedPlan } from '../utils/planGenerator';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  userState: UserSavedState | null;
  saveUserStateInDB: (updates: Partial<UserSavedState>) => Promise<void>;
  generateAndSavePlan: (profile: UserFormData) => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<UserCredential>;
  signupWithEmail: (email: string, pass: string) => Promise<UserCredential>;
  loginWithGoogle: () => Promise<UserCredential>;
  loginWithFacebook: () => Promise<UserCredential>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside an AuthProvider');
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userState, setUserState] = useState<UserSavedState | null>(null);

  // Sync user state from Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(userDocRef);
          
          if (docSnap.exists()) {
            setUserState(docSnap.data() as UserSavedState);
          } else {
            setUserState(null);
          }
        } catch (error) {
          console.error('Error fetching user profile from Firestore:', error);
        }
      } else {
        setUserState(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const saveUserStateInDB = async (updates: Partial<UserSavedState>) => {
    if (!user) return;
    
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const updatedState = {
        ...userState,
        ...updates,
        uid: user.uid,
        createdAt: userState?.createdAt || new Date().toISOString()
      } as UserSavedState;

      await setDoc(userDocRef, updatedState);
      setUserState(updatedState);
    } catch (error) {
      console.error('Error saving user state to Firestore:', error);
      throw error;
    }
  };

  const generateAndSavePlan = async (profile: UserFormData) => {
    if (!user) return;

    const plan = calculatePersonalizedPlan(profile);
    const initialLogs: Record<string, DayTrainingLog> = {};
    
    plan.workoutSchedule.forEach((dayItem) => {
      initialLogs[dayItem.day] = {
        day: dayItem.day,
        exercises: dayItem.exercises.map((ex) => ({
          exerciseId: ex.id,
          exerciseName: ex.name,
          sets: Array.from({ length: ex.defaultSets }, () => ({ weight: '', reps: ex.defaultReps.replace(/[^0-9]/g, '') || '10' })),
          completed: false,
          notes: ''
        }))
      };
    });

    const weightProgress = userState?.weightProgress || [];
    // Add first progress log
    weightProgress.push({
      weight: profile.currentWeightVal,
      weightUnit: profile.weightUnit,
      date: new Date().toISOString().split('T')[0]
    });

    await saveUserStateInDB({
      profile,
      workoutPlan: plan,
      workoutLogs: initialLogs,
      completedDays: userState?.completedDays || [],
      weightProgress
    });
  };

  const loginWithEmail = (email: string, pass: string) => {
    return signInWithEmailAndPassword(auth, email, pass);
  };

  const signupWithEmail = (email: string, pass: string) => {
    return createUserWithEmailAndPassword(auth, email, pass);
  };

  const loginWithGoogle = () => {
    return signInWithPopup(auth, googleProvider);
  };

  const loginWithFacebook = () => {
    return signInWithPopup(auth, facebookProvider);
  };

  const logout = () => {
    return signOut(auth);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      userState,
      saveUserStateInDB,
      generateAndSavePlan,
      loginWithEmail,
      signupWithEmail,
      loginWithGoogle,
      loginWithFacebook,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}
