import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { UserProfile, UserType } from './types';
import { CAREERS_DATABASE, getEducationProgramsForCareer } from './data/careersAndEducation';
import { getTopCareerMatches, calculateMatchBreakdown } from './utils/scoringAlgorithm';
import { generateCalibratedAdvisorResponse } from './utils/advisorUtils';

import { AuthScreen } from './components/AuthScreen';
import { ChoicesSelectionScreen } from './components/ChoicesSelectionScreen';
import { Navbar, ColorTheme } from './components/Navbar';
import { UserProfileEditor } from './components/UserProfileEditor';
import { TopMatchesGrid } from './components/TopMatchesGrid';
import { CareerCard } from './components/CareerCard';
import { MatchBreakdownVisualizer } from './components/MatchBreakdownVisualizer';
import { EducationPathCard } from './components/EducationPathCard';
import { AdvisorResponseCard } from './components/AdvisorResponseCard';
import { SchoolStudentBachelorFinder } from './components/SchoolStudentBachelorFinder';
import { DegreeDetailPage } from './components/DegreeDetailPage';

export default function App() {
  // Color theme state: default 'indigo' (Royal Indigo - Light Theme)
  const [colorTheme, setColorTheme] = useState<ColorTheme>('indigo');

  // Authentication State (default: not logged in)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Choices Confirmation State: false means user goes directly to choices selection screen after login
  const [hasConfirmedChoices, setHasConfirmedChoices] = useState<boolean>(false);

  // Active User Profile (starts null/unauthenticated)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Dedicated Degree Detail Page state (null means standard view, string means dedicated degree detail page)
  const [selectedDegreeDetailPageId, setSelectedDegreeDetailPageId] = useState<string | null>(null);

  // In-memory Auth Token for backend
  const [authToken, setAuthToken] = useState<string | null>(null);

  // Persistent function to save customer profile directly into SQLite database.db
  const persistProfileToDatabase = async (profileToSave: UserProfile) => {
    try {
      const res = await fetch('/api/user/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({
          userId: profileToSave.user_id,
          ...profileToSave,
        }),
      });
      if (res.ok) {
        console.log(`[SQLite] Persisted customer details to database.db for: ${profileToSave.name}`);
      }
    } catch (err) {
      console.error('Failed to persist customer profile to database.db:', err);
    }
  };

  // Handler when logging in from AuthScreen: directly leads to Choices selection
  const handleLogin = (profile: UserProfile) => {
    setUserProfile(profile);
    setIsLoggedIn(true);
    setHasConfirmedChoices(false);
    persistProfileToDatabase(profile);
  };

  // Google Sign-in Handler synced with Cloud SQL
  const handleGoogleLogin = async (user: any, token: string) => {
    setAuthToken(token);
    setIsLoggedIn(true);

    try {
      const res = await fetch('/api/user/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.profile) {
          const dbProf = data.profile;
          const mappedProfile: UserProfile = {
            user_id: user.uid,
            name: dbProf.name || user.displayName || 'Learner',
            age: dbProf.age || 18,
            user_type: dbProf.userType || 'school_student',
            stream: dbProf.stream || undefined,
            education_level: dbProf.educationLevel || "Bachelor's Degree",
            skills: dbProf.skills || [],
            interests: dbProf.interests || [],
            current_role: dbProf.currentRole || null,
            riasec_scores: dbProf.riasecScores || { R: 5, I: 7, A: 6, S: 6, E: 6, C: 5 },
            constraints: {
              budget: dbProf.budget || 'Medium',
              location: dbProf.location || 'Remote / Hybrid',
              timeline: dbProf.timeline || '1 year',
              work_mode_preference: dbProf.workMode || 'Hybrid',
            },
          };
          setUserProfile(mappedProfile);
          setHasConfirmedChoices(true);
          return;
        }
      }
    } catch (err) {
      console.error('Error syncing profile with Cloud SQL / SQLite:', err);
    }

    // Default profile for new user before choices
    const initialProfile: UserProfile = {
      user_id: user.uid,
      name: user.displayName || user.email?.split('@')[0] || 'Learner',
      age: 18,
      user_type: 'school_student',
      education_level: 'High School',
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
    setUserProfile(initialProfile);
    setHasConfirmedChoices(false);
  };

  // Handler when user finishes selecting choices in ChoicesSelectionScreen
  const handleChoicesSubmitted = async (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
    setHasConfirmedChoices(true);
    await persistProfileToDatabase(updatedProfile);
  };

  // Handler to re-open the choices survey from the dashboard
  const handleModifyChoices = () => {
    setHasConfirmedChoices(false);
  };

  // Handler for logging out / switching user
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserProfile(null);
    setAuthToken(null);
    setHasConfirmedChoices(false);
  };

  // Top algorithmic match calculations
  const topMatches = useMemo(() => {
    if (!userProfile) return [];
    return getTopCareerMatches(userProfile, 3);
  }, [userProfile]);

  // Selected Career ID (defaults to top #1 match)
  const [selectedCareerId, setSelectedCareerId] = useState<string>('car_data_scientist');

  // Keep selected career synced if user profile shifts top matches
  useEffect(() => {
    if (topMatches.length > 0) {
      const exists = topMatches.some(m => m.career.career_id === selectedCareerId);
      if (!exists) {
        setSelectedCareerId(topMatches[0].career.career_id);
      }
    }
  }, [topMatches, selectedCareerId]);

  // Active Selected Career Item
  const activeMatchItem = useMemo(() => {
    if (!userProfile) return null;

    const found = topMatches.find(m => m.career.career_id === selectedCareerId);
    if (found) return found;

    // Fallback if selecting a career not in top 3
    const career = CAREERS_DATABASE["Data Scientist"];
    const breakdown = calculateMatchBreakdown(userProfile, career);
    const educationPaths = getEducationProgramsForCareer(career.title, userProfile.constraints.budget);
    return { career, breakdown, educationPaths };
  }, [topMatches, selectedCareerId, userProfile]);

  // AI Advisor Output State
  const [advisorAdvice, setAdvisorAdvice] = useState<string>('');
  const [isAdvisorLoading, setIsAdvisorLoading] = useState<boolean>(false);
  const [advisorSource, setAdvisorSource] = useState<string>('');
  const [advisorError, setAdvisorError] = useState<string | null>(null);

  // Function to invoke AI Advisor endpoint /api/advisor
  const fetchAdvice = useCallback(async () => {
    if (!userProfile || !activeMatchItem) return;

    setIsAdvisorLoading(true);
    setAdvisorError(null);

    const payload = {
      userProfile,
      recommendedCareer: activeMatchItem.career,
      matchBreakdown: activeMatchItem.breakdown,
      educationPaths: activeMatchItem.educationPaths
    };

    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error(`Server response status: ${res.status}`);
      }

      const data = await res.json();
      if (data.error) {
        setAdvisorError(data.error);
      }
      setAdvisorAdvice(data.advice || 'No advice returned.');
      setAdvisorSource(data.source || 'server');

    } catch (err: any) {
      console.error("Error fetching AI advice:", err);
      setAdvisorError("Failed to reach server. Generating local fallback analysis.");
      
      const fallbackText = generateCalibratedAdvisorResponse(
        userProfile,
        activeMatchItem.career,
        activeMatchItem.breakdown,
        activeMatchItem.educationPaths
      );
      
      setAdvisorAdvice(fallbackText);
      setAdvisorSource('offline_fallback');
    } finally {
      setIsAdvisorLoading(false);
    }
  }, [userProfile, activeMatchItem]);

  // Fetch advice when active match item or profile changes (for college students and professionals)
  useEffect(() => {
    if (isLoggedIn && userProfile && activeMatchItem && userProfile.user_type !== 'school_student') {
      fetchAdvice();
    }
  }, [isLoggedIn, userProfile?.user_id, selectedCareerId, userProfile?.constraints.budget, userProfile?.user_type]);

  // Reset to clean custom profile
  const handleResetCustom = () => {
    const currentName = userProfile?.name || "My Career Profile";
    setUserProfile({
      user_id: `custom_${Date.now()}`,
      name: currentName,
      age: 22,
      user_type: "college_student",
      education_level: "Bachelor's Degree",
      skills: ["Analytical Thinking", "Problem Solving"],
      interests: ["Technology", "Continuous Learning"],
      riasec_scores: { R: 5, I: 7, A: 6, S: 6, E: 5, C: 6 },
      constraints: {
        budget: "Medium",
        location: "Remote / Hybrid",
        timeline: "1 year",
        work_mode_preference: "Hybrid"
      },
      current_role: null
    });
  };

  // If not logged in, render AuthScreen
  if (!isLoggedIn || !userProfile) {
    return (
      <AuthScreen 
        onLogin={handleLogin} 
        onGoogleLogin={handleGoogleLogin} 
      />
    );
  }

  // If user selected a degree to inspect, show full DegreeDetailPage in a dedicated new page
  if (selectedDegreeDetailPageId) {
    return (
      <DegreeDetailPage
        degreeIdentifier={selectedDegreeDetailPageId}
        userProfile={userProfile}
        onBack={() => setSelectedDegreeDetailPageId(null)}
        onSelectDegree={(id) => setSelectedDegreeDetailPageId(id)}
      />
    );
  }

  // After login, show Choices Selection Screen first
  if (!hasConfirmedChoices) {
    return (
      <ChoicesSelectionScreen
        initialProfile={userProfile}
        onSubmitChoices={handleChoicesSubmitted}
        onLogout={handleLogout}
        onSelectDegreeDetail={(id) => setSelectedDegreeDetailPageId(id)}
      />
    );
  }

  return (
    <div className={`theme-${colorTheme} min-h-screen bg-[var(--bg-primary,#f8fafc)] text-slate-800 flex flex-col font-sans transition-colors duration-300`}>
      
      {/* Navigation Bar */}
      <Navbar
        userType={userProfile.user_type}
        onUserTypeChange={(type) => {
          setUserProfile(prev => {
            if (!prev) return null;
            const updated = { ...prev, user_type: type };
            persistProfileToDatabase(updated);
            return updated;
          });
        }}
        userName={userProfile.name}
        onLogout={handleLogout}
        onEditChoices={handleModifyChoices}
        onViewDegreeDetail={(id) => setSelectedDegreeDetailPageId(id)}
        colorTheme={colorTheme}
        onColorThemeChange={setColorTheme}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {userProfile.user_type === 'school_student' ? (
          /* ========================================================================= */
          /* PURE SCHOOL STUDENT VIEW: JUST PROVIDE DEGREE AND BRANCH                   */
          /* ========================================================================= */
          <SchoolStudentBachelorFinder
            userProfile={userProfile}
            onUpdateInterests={(updatedInterests) => {
              setUserProfile(prev => {
                if (!prev) return null;
                const updated = { ...prev, interests: updatedInterests };
                persistProfileToDatabase(updated);
                return updated;
              });
            }}
            onUpdateStream={(updatedStream) => {
              setUserProfile(prev => {
                if (!prev) return null;
                const updated = { ...prev, stream: updatedStream };
                persistProfileToDatabase(updated);
                return updated;
              });
            }}
            onOpenChoicesModal={handleModifyChoices}
            onSelectDegreeDetail={(id) => setSelectedDegreeDetailPageId(id)}
          />
        ) : (
          /* ========================================================================= */
          /* COLLEGE STUDENTS & WORKING PROFESSIONALS: FULL CAREER & EDUCATION ENGINE */
          /* ========================================================================= */
          <>
            {/* User Profile & Constraints Editor Card */}
            <UserProfileEditor
              userProfile={userProfile}
              onUpdateProfile={(updated) => {
                setUserProfile(updated);
                persistProfileToDatabase(updated);
              }}
              onResetProfile={handleResetCustom}
              onModifyChoices={handleModifyChoices}
            />

            {/* Top Algorithmic Matches Selector Grid */}
            <TopMatchesGrid
              matches={topMatches}
              selectedCareerId={selectedCareerId}
              onSelectCareer={(id) => setSelectedCareerId(id)}
            />

            {/* AI Advisor Response Section */}
            <AdvisorResponseCard
              adviceText={advisorAdvice}
              isLoading={isAdvisorLoading}
              onRefreshAdvice={fetchAdvice}
              source={advisorSource}
              error={advisorError}
            />

            {/* Active Career & Match Breakdown Grid */}
            {activeMatchItem && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CareerCard career={activeMatchItem.career} isPrimary={true} />
                <MatchBreakdownVisualizer
                  breakdown={activeMatchItem.breakdown}
                  careerTitle={activeMatchItem.career.title}
                />
              </div>
            )}

            {/* Recommended Education Pathways with 100% Free YouTube Courses */}
            {activeMatchItem && (
              <EducationPathCard 
                programs={activeMatchItem.educationPaths} 
                userType={userProfile.user_type}
                careerTitle={activeMatchItem.career.title}
                userInterests={userProfile.interests}
                onViewDegreeDetail={(id) => setSelectedDegreeDetailPageId(id)}
              />
            )}
          </>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-serif-display text-slate-700 font-medium">
            Career & Education Advisor — Career, Education & Free YouTube Learning Platform
          </p>
          <p className="font-mono text-slate-500">
            AI Advisor: Gemini 3.6 Flash • RIASEC Scoring Engine
          </p>
        </div>
      </footer>

    </div>
  );
}
