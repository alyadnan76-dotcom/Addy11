import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, LogIn, UserPlus, Sparkles, AlertCircle } from 'lucide-react';

export default function AuthPage() {
  const { loginWithEmail, signupWithEmail, loginWithGoogle, loginWithFacebook } = useAuth();
  
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    if (!email.trim() || !password) {
      setErrorMsg('Please fill in all fields.');
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await loginWithEmail(email, password);
      } else {
        await signupWithEmail(email, password);
      }
    } catch (err: any) {
      console.error(err);
      let msg = err.message || 'An error occurred during authentication.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        msg = 'Invalid email or password.';
      } else if (err.code === 'auth/email-already-in-use') {
        msg = 'This email is already in use.';
      } else if (err.code === 'auth/weak-password') {
        msg = 'Password should be at least 6 characters.';
      } else if (err.code === 'auth/invalid-email') {
        msg = 'Please enter a valid email address.';
      }
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'facebook') => {
    setErrorMsg('');
    setLoading(true);
    try {
      if (provider === 'google') {
        await loginWithGoogle();
      } else {
        await loginWithFacebook();
      }
    } catch (err: any) {
      console.error(err);
      if (err.code !== 'auth/popup-closed-by-user') {
        setErrorMsg(err.message || 'Failed to authenticate via provider.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-[85vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white border border-gray-100 p-8 sm:p-10 rounded-3xl shadow-xl shadow-emerald-500/5 relative overflow-hidden">
        
        {/* Absolute Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50/50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-50/30 rounded-full blur-2xl -ml-10 -mb-10 pointer-events-none" />

        {/* Brand / Logo */}
        <div className="text-center relative">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-50 text-[#2ECC71] flex items-center justify-center shadow-inner mb-4">
            <Sparkles className="h-6 w-6 animate-pulse" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            {isLogin ? 'Welcome Back' : 'Join FitLens AI'}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {isLogin 
              ? 'Access your saved workout and meal blueprints.' 
              : 'Sign up to generate and save your persistent plans.'}
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-gray-50 p-1.5 rounded-xl border border-gray-100/80">
          <button
            onClick={() => { setIsLogin(true); setErrorMsg(''); }}
            className={`flex-1 h-9 rounded-lg text-xs font-bold transition-all uppercase tracking-wider ${
              isLogin 
                ? 'bg-[#2ECC71] text-white shadow-md shadow-emerald-500/10' 
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Log In
          </button>
          <button
            onClick={() => { setIsLogin(false); setErrorMsg(''); }}
            className={`flex-1 h-9 rounded-lg text-xs font-bold transition-all uppercase tracking-wider ${
              !isLogin 
                ? 'bg-[#2ECC71] text-white shadow-md shadow-emerald-500/10' 
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error Message */}
        <AnimatePresence mode="wait">
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="bg-red-50 text-red-800 text-xs p-3.5 rounded-xl border border-red-150 flex items-start gap-2"
            >
              <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2ECC71]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2ECC71]"
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2ECC71]"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-[#2ECC71] text-white font-bold text-sm shadow-lg shadow-emerald-500/10 hover:shadow-xl hover:shadow-emerald-500/20 hover:bg-emerald-500 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="h-4.5 w-4.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
            ) : isLogin ? (
              <>
                <LogIn className="h-4 w-4" />
                Log In
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                Create Account
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center my-6">
          <div className="flex-grow border-t border-gray-150" />
          <span className="flex-shrink mx-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
            or continue with
          </span>
          <div className="flex-grow border-t border-gray-150" />
        </div>

        {/* Social Authentication */}
        <div className="grid grid-cols-2 gap-3">
          {/* Google */}
          <button
            onClick={() => handleOAuth('google')}
            disabled={loading}
            className="h-11 rounded-xl border border-gray-200 hover:border-gray-300 bg-white text-xs font-bold text-gray-700 transition-all flex items-center justify-center gap-2 shadow-sm hover:bg-gray-50 active:scale-[0.98]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.86-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.11c-2.07-1.93-4.757-3.11-8.274-3.11-6.63 0-12 5.37-12 12s5.37 12 12 12c6.926 0 11.52-4.84 11.52-11.72 0-.79-.085-1.39-.19-1.815H12.24z"
              />
            </svg>
            Google
          </button>

          {/* Facebook */}
          <button
            onClick={() => handleOAuth('facebook')}
            disabled={loading}
            className="h-11 rounded-xl border border-[#1877F2] hover:bg-[#1877F2]/5 bg-white text-xs font-bold text-[#1877F2] transition-all flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
            </svg>
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
