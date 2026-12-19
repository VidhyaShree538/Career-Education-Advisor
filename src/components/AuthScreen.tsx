import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  Lock, 
  Mail, 
  ArrowRight, 
  UserPlus, 
  LogIn,
  AlertCircle,
  User,
  GraduationCap,
  Loader2
} from 'lucide-react';
import { UserProfile, UserType } from '../types';
import { auth, googleAuthProvider } from '../lib/firebase';
import { signInWithPopup } from 'firebase/auth';

interface AuthScreenProps {
  onLogin: (profile: UserProfile) => void;
  onGoogleLogin?: (user: any, idToken: string) => Promise<void>;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, onGoogleLogin }) => {
  // 'login' for existing/old customers, 'signup' for new customers
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Log In Form State (Old Customer) - empty by default
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sign Up / Register Form State (New Customer) - empty by default
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupUserType, setSignupUserType] = useState<UserType>('school_student');
  const [signupEducation, setSignupEducation] = useState<string>("High School (11th/12th)");
  const [signupAge, setSignupAge] = useState<string>('');

  // Handle Log In (Existing Customer via SQLite database.db)
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const identifier = loginIdentifier.trim();
    if (!identifier) {
      setErrorMsg('Please enter your name or registered email address.');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password: loginPassword }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to log in.');
      }

      const dbProf = data.profile;
      const profile: UserProfile = {
        user_id: String(data.user.id),
        name: dbProf?.name || data.user.display_name || identifier,
        age: dbProf?.age || 18,
        user_type: (dbProf?.userType as UserType) || 'school_student',
        stream: dbProf?.stream || undefined,
        education_level: dbProf?.educationLevel || "High School (11th/12th)",
        skills: dbProf?.skills || [],
        interests: dbProf?.interests || [],
        riasec_scores: dbProf?.riasecScores || { R: 5, I: 7, A: 6, S: 6, E: 6, C: 5 },
        constraints: {
          budget: dbProf?.budget || "Medium",
          location: dbProf?.location || "Remote / Hybrid",
          timeline: dbProf?.timeline || "1 year",
          work_mode_preference: dbProf?.workMode || "Hybrid"
        },
        current_role: dbProf?.currentRole || null
      };

      onLogin(profile);
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Sign Up / Register (New User via SQLite database.db)
  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const name = signupName.trim();
    const email = signupEmail.trim();
    if (!name) {
      setErrorMsg('Please enter your full name to create an account.');
      return;
    }
    if (!email) {
      setErrorMsg('Please enter an email address for your account.');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password: signupPassword,
          name,
          user_type: signupUserType,
          stream: signupUserType === 'school_student' ? 'Science (PCM)' : undefined,
          education_level: signupEducation,
          age: parseInt(signupAge, 10) || (signupUserType === 'school_student' ? 17 : 21),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create account.');
      }

      const dbProf = data.profile;
      const newProfile: UserProfile = {
        user_id: String(data.user.id),
        name: name,
        age: parseInt(signupAge, 10) || (signupUserType === 'school_student' ? 17 : 21),
        user_type: signupUserType,
        stream: dbProf?.stream || undefined,
        education_level: signupEducation,
        skills: [],
        interests: [],
        riasec_scores: { R: 5, I: 6, A: 5, S: 5, E: 5, C: 5 },
        constraints: {
          budget: 'Medium',
          location: "Remote / Hybrid",
          timeline: "1 year",
          work_mode_preference: 'Hybrid'
        },
        current_role: null
      };

      onLogin(newProfile);
    } catch (err: any) {
      setErrorMsg(err.message || 'Signup failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Google Sign In (Cloud SQL + Firebase Auth)
  const handleGoogleSignIn = async () => {
    try {
      setIsGoogleLoading(true);
      setErrorMsg(null);
      const result = await signInWithPopup(auth, googleAuthProvider);
      const idToken = await result.user.getIdToken();
      
      if (onGoogleLogin) {
        await onGoogleLogin(result.user, idToken);
      } else {
        const user = result.user;
        const profile: UserProfile = {
          user_id: user.uid,
          name: user.displayName || user.email?.split('@')[0] || 'User',
          age: 20,
          user_type: authMode === 'login' ? 'college_student' : signupUserType,
          education_level: "Bachelor's Degree",
          skills: [],
          interests: [],
          riasec_scores: { R: 5, I: 6, A: 5, S: 5, E: 5, C: 5 },
          constraints: {
            budget: 'Medium',
            location: 'Remote / Hybrid',
            timeline: '1 year',
            work_mode_preference: 'Hybrid',
          },
          current_role: null,
        };
        onLogin(profile);
      }
    } catch (err: any) {
      console.error('Google Sign In error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        setErrorMsg('Google sign-in popup was closed before finishing.');
      } else {
        setErrorMsg(err.message || 'Google sign-in failed. Please try again.');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between p-4 sm:p-6 md:p-10 font-sans relative overflow-x-hidden">
      
      {/* Top ambient subtle light gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-indigo-100/50 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header / Branding */}
      <header className="max-w-xl mx-auto w-full flex items-center justify-between border-b border-slate-200 pb-5 mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shadow-xs">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-display text-2xl font-bold tracking-tight text-slate-900">
                Career & Education Advisor
              </h1>
            </div>
            <p className="text-xs text-slate-500 font-sans">
              Career, Education & Free YouTube Learning Guidance
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-600 font-mono bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>AI Guidance</span>
        </div>
      </header>

      {/* Main Authentication Container */}
      <main className="max-w-md mx-auto w-full relative z-10 my-auto">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xl">
          {/* Mode Switcher: Log In (Old Customer) vs Sign Up (New Customer) */}
          <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200 mb-6 text-xs font-medium">
            <button
              type="button"
              onClick={() => { setAuthMode('login'); setErrorMsg(null); }}
              className={`flex-1 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 ${
                authMode === 'login'
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>Log In (Old Customer)</span>
            </button>

            <button
              type="button"
              onClick={() => { setAuthMode('signup'); setErrorMsg(null); }}
              className={`flex-1 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 ${
                authMode === 'signup'
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up (New User)</span>
            </button>
          </div>

          {/* Headline */}
          <div className="text-center mb-6 space-y-1">
            <h2 className="font-serif-display text-2xl font-bold text-slate-900">
              {authMode === 'login' ? 'Welcome Back' : 'Create New Account'}
            </h2>
            <p className="text-xs text-slate-500">
              {authMode === 'login' 
                ? 'Sign in to access your advisor & select your career choices.' 
                : 'Register as a new user to set your personalized preferences.'}
            </p>
          </div>

          {/* Error Alert Box */}
          {errorMsg && (
            <div className="mb-5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Continue with Google */}
          <div className="mb-6">
            <button
              type="button"
              disabled={isGoogleLoading}
              onClick={handleGoogleSignIn}
              className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-3 cursor-pointer hover:border-slate-400 active:scale-[0.99] disabled:opacity-50"
            >
              {isGoogleLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              )}
              <span>Continue with Google</span>
            </button>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase tracking-wider text-slate-400">
                <span className="bg-white px-2">or with account details</span>
              </div>
            </div>
          </div>

          {/* 1. LOG IN FORM (OLD CUSTOMER) */}
          {authMode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Name or Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your name or email"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Log In & Proceed</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  New customer?{' '}
                  <button
                    type="button"
                    onClick={() => { setAuthMode('signup'); setErrorMsg(null); }}
                    className="text-indigo-600 hover:text-indigo-800 font-semibold underline underline-offset-2 ml-1 cursor-pointer"
                  >
                    Sign Up as New User
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* 2. SIGN UP / REGISTER FORM (NEW CUSTOMER) */}
          {authMode === 'signup' && (
            <form onSubmit={handleSignUpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-indigo-600">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Create Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    placeholder="Create a secure password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <select
                    value={signupUserType}
                    onChange={(e) => setSignupUserType(e.target.value as UserType)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  >
                    <option value="school_student">School Student</option>
                    <option value="college_student">College Student</option>
                    <option value="professional">Professional</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Education Level
                  </label>
                  <select
                    value={signupEducation}
                    onChange={(e) => setSignupEducation(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white"
                  >
                    <option value="High School">High School</option>
                    <option value="Associate's Degree">Associate's Degree</option>
                    <option value="Bachelor's Degree">Bachelor's Degree</option>
                    <option value="Master's Degree">Master's Degree</option>
                    <option value="Doctorate">Doctorate / Ph.D.</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account & Select Choices</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                  Already registered?{' '}
                  <button
                    type="button"
                    onClick={() => { setAuthMode('login'); setErrorMsg(null); }}
                    className="text-indigo-600 hover:text-indigo-800 font-semibold underline underline-offset-2 ml-1 cursor-pointer"
                  >
                    Log In as Existing Customer
                  </button>
                </p>
              </div>
            </form>
          )}

        </div>
      </main>

      {/* Footer Branding */}
      <footer className="max-w-xl mx-auto w-full text-center text-xs text-slate-400 pt-6 border-t border-slate-200 mt-6 relative z-10 font-mono">
        Career & Education Advisor • Navigation Engine
      </footer>

    </div>
  );
};
