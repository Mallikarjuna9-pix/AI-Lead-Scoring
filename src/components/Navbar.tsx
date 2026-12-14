import React from 'react';
import { Sparkles, Shield, User, LogOut, RefreshCw, Database, Menu } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile | null;
  isDemoMode: boolean;
  onToggleDemoMode: () => void;
  onToggleMobileMenu: () => void;
  onOpenAuthModal: () => void;
  onLogout: () => void;
  onResetDemoData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  isDemoMode,
  onToggleDemoMode,
  onToggleMobileMenu,
  onOpenAuthModal,
  onLogout,
  onResetDemoData,
}) => {
  return (
    <header className="h-16 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between">
      {/* Left: Hamburger menu + Brand Logo & Title */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-white/20">
          <Sparkles className="w-5 h-5 text-white animate-pulse" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg md:text-xl bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-transparent">
              AI Lead Scoring
            </span>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block">
            Intelligent Lead Scoring & Conversion Prediction System
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Demo Mode Toggle */}
        <div className="hidden sm:flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1">
          <button
            onClick={onToggleDemoMode}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center space-x-1.5 ${
              isDemoMode
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Demo Mode</span>
          </button>
          <button
            onClick={() => {
              if (isDemoMode) onToggleDemoMode();
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              !isDemoMode
                ? 'bg-slate-800 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Workspace
          </button>
        </div>

        {isDemoMode && (
          <button
            onClick={onResetDemoData}
            title="Reset Demo Data"
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-slate-800 flex items-center space-x-1 text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Reset</span>
          </button>
        )}

        {/* User Profile / Auth */}
        {user ? (
          <div className="flex items-center space-x-3 pl-3 border-l border-slate-800">
            <div className="hidden md:block text-right">
              <div className="text-xs font-semibold text-slate-200">{user.name}</div>
              <div className="text-[10px] text-blue-400">{user.company}</div>
            </div>
            <div className="relative group">
              <button className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm ring-2 ring-indigo-500/50">
                {user.name.charAt(0)}
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 hidden group-hover:block z-50">
                <div className="px-4 py-2 border-b border-slate-800">
                  <p className="text-xs font-semibold text-white">{user.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 text-xs text-rose-400 hover:bg-slate-800/80 flex items-center space-x-2 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={onOpenAuthModal}
            className="flex items-center space-x-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-semibold rounded-lg shadow-lg shadow-indigo-600/25 transition-all transform hover:scale-[1.02]"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
};
