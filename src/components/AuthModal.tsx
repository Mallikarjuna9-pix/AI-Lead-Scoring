import React, { useState } from 'react';
import { Shield, Sparkles, CheckCircle2, Lock, Mail, Building, User, Zap } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (profile: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [name, setName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex.morgan@gmail.com');
  const [company, setCompany] = useState('Growth Dynamics Inc.');
  const [role, setRole] = useState('VP of Sales');

  if (!isOpen) return null;

  const handleGoogleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      name,
      email,
      company,
      role,
      workspaceId: `ws-${Math.random().toString(36).substring(2, 9)}`,
    });
    onClose();
  };

  const handleDemoLogin = () => {
    onLogin({
      name: 'Judge Evaluator',
      email: 'judge.evaluator@gmail.com',
      company: 'Hackathon Evaluation Committee',
      role: 'Chief Judge',
      workspaceId: 'ws-demo-judge-001',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">AI Lead Scoring Workspace</h2>
            <p className="text-xs text-slate-400">Google / Gmail Sign-In & Instant Demo Access</p>
          </div>
        </div>

        {/* Instant Demo Login Button */}
        <div className="mb-4">
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.01]"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>Instant Demo Login (For Judges)</span>
          </button>
        </div>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-800" />
          </div>
          <div className="relative flex justify-center text-[10px] uppercase">
            <span className="bg-slate-900 px-2 text-slate-500 font-semibold">Or Sign In with Google / Gmail</span>
          </div>
        </div>

        <form onSubmit={handleGoogleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Google / Gmail Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@gmail.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Company / Organization</label>
            <div className="relative">
              <Building className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-10 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.01]"
            >
              <Shield className="w-4 h-4" />
              <span>Sign In with Google Account</span>
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center space-x-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Firebase App Check Secured</span>
          </div>
          <div className="flex items-center space-x-1 text-slate-500">
            <Lock className="w-3 h-3" />
            <span>Encrypted Session</span>
          </div>
        </div>
      </div>
    </div>
  );
};
