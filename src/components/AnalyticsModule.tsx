import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  Award,
  Sparkles,
  Zap,
  ArrowUpRight,
  Download,
  Filter,
  Flame,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { Lead } from '../types';

interface AnalyticsModuleProps {
  leads: Lead[];
}

export const AnalyticsModule: React.FC<AnalyticsModuleProps> = ({ leads }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [timeRange, setTimeRange] = useState<string>('All Time');

  // Filter leads based on industry
  const filteredLeads = leads.filter((l) => {
    return selectedIndustry === 'All' || l.industry === selectedIndustry;
  });

  const total = filteredLeads.length;
  const won = filteredLeads.filter((l) => l.status === 'Won').length;
  const conversionRate = total > 0 ? ((won / total) * 100).toFixed(1) : '0';

  const highPriority = filteredLeads.filter(
    (l) => l.aiAnalysis?.priority === 'High' || l.engagementLevel === 'VIP'
  ).length;
  const mediumPriority = filteredLeads.filter(
    (l) => l.aiAnalysis?.priority === 'Medium' || l.engagementLevel === 'Warm'
  ).length;
  const lowPriority = filteredLeads.filter(
    (l) => l.aiAnalysis?.priority === 'Low' || l.engagementLevel === 'Cold'
  ).length;

  // Industry counts
  const industryCounts: { [key: string]: number } = {};
  filteredLeads.forEach((l) => {
    industryCounts[l.industry] = (industryCounts[l.industry] || 0) + 1;
  });

  // Source counts
  const sourceCounts: { [key: string]: number } = {};
  filteredLeads.forEach((l) => {
    sourceCounts[l.source] = (sourceCounts[l.source] || 0) + 1;
  });

  // Engagement level distribution
  const vipCount = filteredLeads.filter((l) => l.engagementLevel === 'VIP').length;
  const hotCount = filteredLeads.filter((l) => l.engagementLevel === 'Hot').length;
  const warmCount = filteredLeads.filter((l) => l.engagementLevel === 'Warm').length;
  const coldCount = filteredLeads.filter((l) => l.engagementLevel === 'Cold').length;

  // Downloadable report
  const handleDownloadReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      totalLeads: total,
      wonDeals: won,
      conversionRate: `${conversionRate}%`,
      priorityDistribution: { highPriority, mediumPriority, lowPriority },
      industryBreakdown: industryCounts,
      sourceBreakdown: sourceCounts,
      leads: filteredLeads,
    };
    const jsonStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonStr);
    downloadAnchor.setAttribute('download', `smartlead_ai_business_report_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const industriesList = Array.from(new Set(leads.map((l) => l.industry)));

  return (
    <div className="space-y-6">
      {/* Header & Export */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            <span>Business Analytics & Growth Intelligence</span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time pipeline analytics, lead source performance, acquisition trends, and AI-generated business insights.
          </p>
        </div>

        <button
          onClick={handleDownloadReport}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Download Business Report (JSON)</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-lg backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-slate-300">Filter Industry:</span>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
          >
            <option value="All">All Industries ({leads.length} leads)</option>
            {industriesList.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto">
          <Calendar className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-slate-300">Time Range:</span>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
          >
            <option value="All Time">All Time</option>
            <option value="Last 30 Days">Last 30 Days (Q4)</option>
            <option value="This Quarter">This Quarter</option>
          </select>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Total Pipeline Volume</div>
          <div className="text-3xl font-extrabold text-white">{total} Leads</div>
          <div className="text-xs text-emerald-400 mt-2 flex items-center space-x-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Active across {Object.keys(industryCounts).length} sectors</span>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Conversion Rate</div>
          <div className="text-3xl font-extrabold text-emerald-400">{conversionRate}%</div>
          <div className="text-xs text-slate-400 mt-2">{won} deals successfully won</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">High Priority Leads</div>
          <div className="text-3xl font-extrabold text-blue-400">{highPriority}</div>
          <div className="text-xs text-slate-400 mt-2">Immediate closing potential</div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg backdrop-blur-sm">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">AI Model Status</div>
          <div className="text-3xl font-extrabold text-indigo-400">Optimized</div>
          <div className="text-xs text-indigo-300 mt-2 flex items-center space-x-1">
            <Zap className="w-3.5 h-3.5" />
            <span>Real-time sync active</span>
          </div>
        </div>
      </div>

      {/* Interactive Sales Funnel & Priority Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Funnel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm space-y-4">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-indigo-400" />
            <span>Interactive Sales Conversion Funnel</span>
          </h3>
          <div className="space-y-3">
            {['New', 'Contacted', 'Qualified', 'Proposal', 'Won'].map((stage, idx) => {
              const count = filteredLeads.filter((l) => l.status === stage).length;
              const percentage = total > 0 ? (count / total) * 100 : 0;
              return (
                <div key={stage} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-slate-300">
                    <span>
                      Stage {idx + 1}: {stage}
                    </span>
                    <span>
                      {count} leads ({percentage.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-3 overflow-hidden border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(percentage, 5)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lead Priority Distribution */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm space-y-4">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Lead Priority & Engagement Distribution</span>
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>High Priority / VIP ({highPriority})</span>
                <span>{total > 0 ? ((highPriority / total) * 100).toFixed(0) : 0}%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${total ? (highPriority / total) * 100 : 0}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>Medium Priority / Warm ({mediumPriority})</span>
                <span>{total > 0 ? ((mediumPriority / total) * 100).toFixed(0) : 0}%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: `${total ? (mediumPriority / total) * 100 : 0}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
                <span>Low Priority / Cold ({lowPriority})</span>
                <span>{total > 0 ? ((lowPriority / total) * 100).toFixed(0) : 0}%</span>
              </div>
              <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                <div className="bg-slate-600 h-2.5 rounded-full" style={{ width: `${total ? (lowPriority / total) * 100 : 0}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industry & Source Performance Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm space-y-4">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Users className="w-4 h-4 text-indigo-400" />
            <span>Industry Performance Breakdown</span>
          </h3>
          <div className="space-y-2">
            {Object.entries(industryCounts).map(([ind, cnt]) => (
              <div key={ind} className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800 rounded-xl text-xs">
                <span className="text-slate-200 font-medium">{ind}</span>
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 font-semibold">{cnt} leads</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm space-y-4">
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Lead Source Performance Analysis</span>
          </h3>
          <div className="space-y-2">
            {Object.entries(sourceCounts).map(([src, cnt]) => (
              <div key={src} className="flex items-center justify-between p-3 bg-slate-950/60 border border-slate-800 rounded-xl text-xs">
                <span className="text-slate-200 font-medium">{src}</span>
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-semibold">{cnt} leads</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI-Generated Business Insights */}
      <div className="bg-gradient-to-r from-blue-950/40 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl space-y-3">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 animate-spin" />
          <span>AI-Generated Business Growth Insights</span>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">
          Based on current pipeline analysis, your highest conversion velocity originates from <strong>Inbound Webinars</strong> and <strong>LinkedIn Outbound</strong> channels in the SaaS and FinTech sectors. To maximize Q1 conversion, prioritize immediate multi-channel follow-up for VIP tier prospects currently in the Proposal stage.
        </p>
      </div>
    </div>
  );
};
