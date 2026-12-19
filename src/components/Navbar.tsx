import React, { useState, useRef, useEffect } from 'react';
import { 
  Compass, 
  Users, 
  BookOpen, 
  UserCheck, 
  LogOut, 
  User as UserIcon, 
  SlidersHorizontal,
  Palette,
  Check
} from 'lucide-react';
import { UserType } from '../types';

export type ColorTheme = 'indigo' | 'sapphire' | 'amber' | 'violet' | 'midnight';

interface NavbarProps {
  userType: UserType;
  onUserTypeChange: (type: UserType) => void;
  userName?: string;
  onLogout?: () => void;
  onEditChoices?: () => void;
  onViewDegreeDetail?: (degreeId: string) => void;
  colorTheme: ColorTheme;
  onColorThemeChange: (theme: ColorTheme) => void;
}

export const THEME_OPTIONS: { id: ColorTheme; name: string; dotClass: string; badge: string }[] = [
  { id: 'indigo', name: 'Royal Indigo', dotClass: 'bg-indigo-600 shadow-indigo-500/50', badge: 'Default' },
  { id: 'sapphire', name: 'Sapphire & Cyan', dotClass: 'bg-sky-500 shadow-sky-500/50', badge: 'Electric Blue' },
  { id: 'amber', name: 'Warm Amber', dotClass: 'bg-amber-500 shadow-amber-500/50', badge: 'Warm Gold' },
  { id: 'violet', name: 'Royal Violet', dotClass: 'bg-violet-600 shadow-violet-500/50', badge: 'Lavender' },
  { id: 'midnight', name: 'Classic Slate', dotClass: 'bg-slate-700 shadow-slate-500/50', badge: 'Deep Slate' },
];

export const Navbar: React.FC<NavbarProps> = ({
  userType,
  onUserTypeChange,
  userName,
  onLogout,
  onEditChoices,
  onViewDegreeDetail,
  colorTheme,
  onColorThemeChange
}) => {
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeThemeMeta = THEME_OPTIONS.find(t => t.id === colorTheme) || THEME_OPTIONS[0];

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 text-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shadow-xs">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-display text-xl font-bold tracking-tight text-slate-900">
                Career Advisor
              </h1>
              <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-200">
                AI
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold hidden sm:block">
              Career & Education Platform
            </p>
          </div>
        </div>

        {/* User Type Selector Tabs */}
        <div className="hidden md:flex items-center p-1 bg-slate-100/90 rounded-xl border border-slate-200 text-xs">
          <button
            onClick={() => onUserTypeChange('school_student')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-1.5 ${
              userType === 'school_student'
                ? 'bg-white text-indigo-700 shadow-xs font-semibold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            School Student
          </button>

          <button
            onClick={() => onUserTypeChange('college_student')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-1.5 ${
              userType === 'college_student'
                ? 'bg-white text-indigo-700 shadow-xs font-semibold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            College Student
          </button>

          <button
            onClick={() => onUserTypeChange('professional')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-1.5 ${
              userType === 'professional'
                ? 'bg-white text-indigo-700 shadow-xs font-semibold border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Working Professional
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* Explore Degrees Button */}
          {onViewDegreeDetail && (
            <button
              onClick={() => onViewDegreeDetail('deg_btech')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
              title="Browse Bachelor Degrees & Curriculum"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Degrees Explorer</span>
            </button>
          )}

          {/* Theme Switcher Button & Dropdown */}
          <div className="relative" ref={themeMenuRef}>
            <button
              onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 flex items-center gap-1.5 transition-colors shadow-xs"
              title="Change Color Theme"
            >
              <div className={`w-3 h-3 rounded-full ${activeThemeMeta.dotClass}`} />
              <Palette className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline text-slate-700 font-medium">Theme</span>
            </button>

            {isThemeMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 animate-fade-in space-y-1">
                <div className="px-2 py-1.5 text-[11px] font-bold text-slate-500 border-b border-slate-100 uppercase tracking-wider flex items-center justify-between">
                  <span>Color Theme</span>
                  <span className="text-[10px] text-indigo-600 font-normal">Active</span>
                </div>
                {THEME_OPTIONS.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      onColorThemeChange(theme.id);
                      setIsThemeMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      colorTheme === theme.id
                        ? 'bg-slate-100 text-indigo-700 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-3.5 h-3.5 rounded-full ${theme.dotClass}`} />
                      <span>{theme.name}</span>
                    </div>
                    {colorTheme === theme.id && (
                      <Check className="w-3.5 h-3.5 text-indigo-600" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {userName && (
            <div className="hidden xl:flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
              <UserIcon className="w-3.5 h-3.5 text-indigo-600" />
              <span>User: <strong className="text-slate-900 font-serif-display">{userName}</strong></span>
            </div>
          )}

          {onEditChoices && (
            <button
              onClick={onEditChoices}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs flex items-center gap-1.5 transition-all"
              title="Edit your skills, interests and choices"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Modify Choices</span>
              <span className="sm:hidden">Choices</span>
            </button>
          )}

          {onLogout && (
            <button
              onClick={onLogout}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 hover:border-rose-200 flex items-center gap-1.5 transition-colors shadow-xs"
              title="Switch user or log out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          )}
        </div>

      </div>

      {/* Mobile User Type Selector Bar */}
      <div className="md:hidden flex border-t border-slate-200 bg-slate-50 p-2 justify-around text-xs">
        <button
          onClick={() => onUserTypeChange('school_student')}
          className={`px-2.5 py-1 rounded-md font-medium ${
            userType === 'school_student' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-600'
          }`}
        >
          School
        </button>
        <button
          onClick={() => onUserTypeChange('college_student')}
          className={`px-2.5 py-1 rounded-md font-medium ${
            userType === 'college_student' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-600'
          }`}
        >
          College
        </button>
        <button
          onClick={() => onUserTypeChange('professional')}
          className={`px-2.5 py-1 rounded-md font-medium ${
            userType === 'professional' ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-600'
          }`}
        >
          Professional
        </button>
      </div>
    </header>
  );
};
