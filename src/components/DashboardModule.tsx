import React from 'react';
import {
  Users,
  Flame,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Lead, ActivityItem } from '../types';
import { ActiveTab } from './Sidebar';

interface DashboardModuleProps {
  leads: Lead[];
  activities: ActivityItem[];
  isDemoMode: boolean;
  onNavigate: (tab: ActiveTab) => void;
}

export const DashboardModule: React.FC<DashboardModuleProps> = ({
  leads,
  activities,
  isDemoMode,
  onNavigate,
}) => {
  const totalLeads = leads.length;
  const highPriorityLeads = leads.filter(
    (l) => l.aiAnalysis?.priority === 'High' || l.engagementLevel === 'VIP'
  ).length;
  const mediumPriorityLeads = leads.filter(
    (l) => l.aiAnalysis?.priority === 'Medium' || l.engagementLevel === 'Warm'
  ).length;
  const lowPriorityLeads = leads.filter(
    (l) => l.aiAnalysis?.priority === 'Low' || l.engagementLevel === 'Cold'
  ).length;
  const convertedLeads = leads.filter((l) => l.status === 'Won').length;
  const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0';

  // Lead quality distribution counts
  const vipCount = leads.filter((l) => l.engagementLevel === 'VIP').length;
  const hotCount = leads.filter((l) => l.engagementLevel === 'Hot').length;
  const warmCount = leads.filter((l) => l.engagementLevel === 'Warm').length;
  const coldCount = leads.filter((l) => l.engagementLevel === 'Cold').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-950/60 to-slate-900 border border-indigo-500/30 p-6 shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>AI Lead Scoring Intelligence Center</span>
              {isDemoMode && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px]">
                  Demo Data Active (15 Sample Leads)
                </span>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Executive Sales Intelligence Dashboard
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Real-time lead scoring, predictive conversion analytics, and Gemini AI sales recommendations.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('leads')}
              className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all"
            >
              <Users className="w-4 h-4" />
              <span>Manage Leads ({totalLeads})</span>
            </button>
            <button
              onClick={() => onNavigate('scoring')}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold rounded-xl flex items-center space-x-2 transition-all"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>AI Lead Scoring</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Leads</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white">{totalLeads}</div>
          <div className="flex items-center space-x-1 mt-2 text-xs text-emerald-400">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% this month</span>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">High Priority</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white">{highPriorityLeads}</div>
          <div className="mt-2 text-xs text-slate-400">Score &gt; 80 / VIP Tier</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Medium Priority</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white">{mediumPriorityLeads}</div>
          <div className="mt-2 text-xs text-slate-400">Score 60 - 80 / Warm</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/50 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Converted Leads</span>
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white">{convertedLeads}</div>
          <div className="mt-2 text-xs text-slate-400">Status Won</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/50 transition-all sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Conversion Rate</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-white">{conversionRate}%</div>
          <div className="mt-2 text-xs text-emerald-400">AI Model Calibrated</div>
        </div>
      </div>

      {/* Charts & Lead Quality Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lead Quality Breakdown */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm lg:col-span-1">
          <h3 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
            <Award className="w-4 h-4 text-indigo-400" />
            <span>Lead Quality Breakdown</span>
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>VIP Tier</span>
                <span>{vipCount} leads</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2.5 rounded-full"
                  style={{ width: `${totalLeads ? (vipCount / totalLeads) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>Hot Leads</span>
                <span>{hotCount} leads</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2.5 rounded-full"
                  style={{ width: `${totalLeads ? (hotCount / totalLeads) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>Warm Leads</span>
                <span>{warmCount} leads</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 h-2.5 rounded-full"
                  style={{ width: `${totalLeads ? (warmCount / totalLeads) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>Cold Leads</span>
                <span>{coldCount} leads</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-slate-600 to-slate-500 h-2.5 rounded-full"
                  style={{ width: `${totalLeads ? (coldCount / totalLeads) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <button
              onClick={() => onNavigate('scoring')}
              className="w-full py-2.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center space-x-2"
            >
              <span>View Transparent Scoring Criteria</span>
            </button>
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Recent Sales & AI Activity</span>
            </h3>
            <span className="text-xs text-slate-400">Live synchronized</span>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {activities.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">No recent activity recorded yet.</p>
            ) : (
              activities.map((act) => (
                <div
                  key={act.id}
                  className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl flex items-start justify-between gap-3"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">{act.title}</h4>
                      <p className="text-[11px] text-slate-300 mt-0.5">{act.description}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 shrink-0">{act.timestamp}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
