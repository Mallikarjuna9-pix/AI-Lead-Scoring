import React from 'react';
import {
  LayoutDashboard,
  Users,
  Brain,
  TrendingUp,
  MessageSquare,
  Send,
  BarChart3,
  Rocket,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export type ActiveTab =
  | 'dashboard'
  | 'leads'
  | 'scoring'
  | 'conversion'
  | 'assistant'
  | 'followup'
  | 'analytics'
  | 'growth';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  leadCount: number;
  highPriorityCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  leadCount,
  highPriorityCount,
}) => {
  const menuItems: { id: ActiveTab; label: string; icon: any; badge?: number; badgeColor?: string }[] = [
    { id: 'dashboard', label: 'AI Dashboard', icon: LayoutDashboard },
    { id: 'leads', label: 'Lead Management', icon: Users, badge: leadCount },
    { id: 'scoring', label: 'AI Lead Scoring', icon: Brain, badge: highPriorityCount, badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
    { id: 'conversion', label: 'Conversion Prediction', icon: TrendingUp },
    { id: 'assistant', label: 'AI Sales Assistant', icon: MessageSquare },
    { id: 'followup', label: 'Smart Follow-Up', icon: Send },
    { id: 'analytics', label: 'Business Analytics', icon: BarChart3 },
    { id: 'growth', label: 'Growth Intelligence', icon: Rocket },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800/80 flex flex-col shrink-0 min-h-[calc(100vh-4rem)]">
      {/* Workspace Banner */}
      <div className="p-4 m-3 rounded-xl bg-gradient-to-br from-blue-950/40 via-indigo-950/30 to-slate-900 border border-indigo-500/20 shadow-inner">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold mb-1">
          <ShieldCheck className="w-4 h-4" />
          <span>Secure Workspace Active</span>
        </div>
        <p className="text-[11px] text-slate-400">Firebase Firestore & Gemini AI synchronized</p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 py-2">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Core Modules
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600/90 to-indigo-600/90 text-white shadow-lg shadow-indigo-600/25 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`px-2 py-0.5 text-[10px] rounded-full border ${
                    item.badgeColor || (isActive ? 'bg-white/20 text-white border-white/30' : 'bg-slate-800 text-slate-300 border-slate-700')
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom AI Status widget */}
      <div className="p-4 m-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
        <div className="flex items-center space-x-2 text-emerald-400 mb-1 font-medium">
          <Zap className="w-3.5 h-3.5 animate-bounce" />
          <span>Gemini AI Engine Ready</span>
        </div>
        <p className="text-[10px] text-slate-400 leading-relaxed">
          Real-time scoring and predictive conversion engine active.
        </p>
      </div>
    </aside>
  );
};
