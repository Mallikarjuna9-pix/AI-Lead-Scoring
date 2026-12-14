import React, { useState } from 'react';
import {
  Brain,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Target,
  History,
  Info,
} from 'lucide-react';
import { Lead } from '../types';

interface LeadScoringModuleProps {
  leads: Lead[];
  onScoreLead: (lead: Lead) => void;
  isLoading: boolean;
}

export const LeadScoringModule: React.FC<LeadScoringModuleProps> = ({
  leads,
  onScoreLead,
  isLoading,
}) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id || '');
  const [activeSubTab, setActiveSubTab] = useState<'analysis' | 'history'>('analysis');

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || leads[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Brain className="w-6 h-6 text-indigo-400" />
            <span>AI Lead Scoring & Explainability Engine</span>
          </h2>
          <p className="text-xs text-slate-400">
            Deterministic and explainable lead scoring analyzing budget, engagement, requirements, and interaction history.
          </p>
        </div>

        {selectedLead && (
          <button
            onClick={() => onScoreLead(selectedLead)}
            disabled={isLoading}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Analyzing Lead with Gemini...' : `Run Scoring Analysis for "${selectedLead.name}"`}</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leads Selector Sidebar */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-lg backdrop-blur-sm lg:col-span-1 space-y-3">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Select Lead to Inspect</span>
            <span className="text-[10px] text-indigo-400 font-semibold">{leads.length} leads</span>
          </div>

          <div className="space-y-1.5 max-h-[550px] overflow-y-auto pr-1">
            {leads.map((lead) => {
              const isSelected = lead.id === selectedLead?.id;
              const score = lead.aiAnalysis?.score;
              return (
                <button
                  key={lead.id}
                  onClick={() => setSelectedLeadId(lead.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600/90 to-indigo-600/90 text-white shadow-md shadow-indigo-600/20'
                      : 'bg-slate-950/60 hover:bg-slate-800/60 text-slate-300 border border-slate-800/80'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="font-semibold text-xs truncate">{lead.name}</div>
                    <div className={`text-[10px] truncate ${isSelected ? 'text-indigo-100' : 'text-slate-400'}`}>
                      {lead.company}
                    </div>
                  </div>
                  {score !== undefined ? (
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-md shrink-0 ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : score >= 80
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : score >= 60
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-rose-500/20 text-rose-400'
                      }`}
                    >
                      {score}
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500">Unscored</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lead Deep Analysis Panel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm lg:col-span-2 space-y-6">
          {selectedLead ? (
            <>
              {/* Top Summary of Selected Lead */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {selectedLead.industry}
                    </span>
                    <span className="text-xs text-slate-400">Budget: <strong className="text-emerald-400">{selectedLead.budget}</strong></span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white">{selectedLead.name}</h3>
                  <p className="text-xs text-slate-400">{selectedLead.company} • {selectedLead.email}</p>
                </div>

                {selectedLead.aiAnalysis ? (
                  <div className="flex items-center space-x-4 bg-slate-950 border border-slate-800 rounded-2xl p-4">
                    <div className="text-center">
                      <div className="text-2xl font-extrabold text-white">
                        {selectedLead.aiAnalysis.score}
                        <span className="text-xs text-slate-400 font-normal">/100</span>
                      </div>
                      <div className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider">Heuristic Score</div>
                    </div>
                    <div className="h-8 w-px bg-slate-800" />
                    <div className="text-center">
                      <div className={`text-sm font-extrabold px-3 py-1 rounded-lg border ${
                        selectedLead.aiAnalysis.priority === 'High'
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          : selectedLead.aiAnalysis.priority === 'Medium'
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                          : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                      }`}>
                        {selectedLead.aiAnalysis.priority} Priority
                      </div>
                      <div className="text-[9px] text-slate-400 mt-0.5">Priority Classification</div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => onScoreLead(selectedLead)}
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md"
                  >
                    Generate Scoring Analysis
                  </button>
                )}
              </div>

              {/* Sub-tabs: Analysis vs Score History */}
              {selectedLead.aiAnalysis && (
                <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
                  <button
                    onClick={() => setActiveSubTab('analysis')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
                      activeSubTab === 'analysis'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Explainable Analysis</span>
                  </button>
                  <button
                    onClick={() => setActiveSubTab('history')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
                      activeSubTab === 'history'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    <History className="w-3.5 h-3.5" />
                    <span>Score History ({selectedLead.aiAnalysis.scoreHistory?.length || 1})</span>
                  </button>
                </div>
              )}

              {selectedLead.aiAnalysis ? (
                activeSubTab === 'analysis' ? (
                  <div className="space-y-6">
                    {/* Transparency Notice */}
                    <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-start space-x-2.5 text-[11px] text-slate-400">
                      <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <div>
                        <strong>Transparency Notice:</strong> {selectedLead.aiAnalysis.heuristicScoreLabel || 'Heuristic Lead-Priority Score'}. This score is a deterministic and explainable heuristic evaluation of lead engagement and budget fit, not a statistically validated conversion probability.
                      </div>
                    </div>

                    {/* Score Explanation Reason */}
                    <div className="p-4 bg-slate-950/80 border border-indigo-500/30 rounded-xl">
                      <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                        <Zap className="w-3.5 h-3.5" />
                        <span>Why this score was assigned</span>
                      </h4>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {selectedLead.aiAnalysis.reason}
                      </p>
                    </div>

                    {/* Signals, Missing Info, Risk Factors Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Positive Buying Signals */}
                      <div className="p-4 bg-slate-950/60 border border-emerald-500/20 rounded-xl space-y-2">
                        <div className="flex items-center space-x-1.5 text-emerald-400 text-xs font-bold">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Positive Buying Signals</span>
                        </div>
                        <ul className="space-y-1.5">
                          {selectedLead.aiAnalysis.positiveSignals.map((sig, i) => (
                            <li key={i} className="text-[11px] text-slate-300 flex items-start space-x-1.5">
                              <span className="text-emerald-400 mt-0.5">•</span>
                              <span>{sig}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Missing Information to Request */}
                      <div className="p-4 bg-slate-950/60 border border-amber-500/20 rounded-xl space-y-2">
                        <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold">
                          <Target className="w-4 h-4" />
                          <span>Missing Info to Request</span>
                        </div>
                        <ul className="space-y-1.5">
                          {selectedLead.aiAnalysis.missingInfo.map((info, i) => (
                            <li key={i} className="text-[11px] text-slate-300 flex items-start space-x-1.5">
                              <span className="text-amber-400 mt-0.5">•</span>
                              <span>{info}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Risk Factors / Negative Signals */}
                      <div className="p-4 bg-slate-950/60 border border-rose-500/20 rounded-xl space-y-2">
                        <div className="flex items-center space-x-1.5 text-rose-400 text-xs font-bold">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Risk Factors / Negative Signals</span>
                        </div>
                        <ul className="space-y-1.5">
                          {selectedLead.aiAnalysis.riskFactors.map((risk, i) => (
                            <li key={i} className="text-[11px] text-slate-300 flex items-start space-x-1.5">
                              <span className="text-rose-400 mt-0.5">•</span>
                              <span>{risk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Recommended Next Best Sales Action */}
                    <div className="p-4 bg-gradient-to-r from-blue-950/50 to-indigo-950/50 border border-indigo-500/30 rounded-xl flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Recommended Next Best Sales Action</span>
                        <p className="text-xs font-semibold text-white">{selectedLead.aiAnalysis.recommendedAction}</p>
                      </div>
                      <button
                        onClick={() => onScoreLead(selectedLead)}
                        disabled={isLoading}
                        className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shrink-0 transition-colors disabled:opacity-50"
                      >
                        {isLoading ? 'Analyzing...' : 'Re-Evaluate'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Score & Analysis History Log</h4>
                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                      {selectedLead.aiAnalysis.scoreHistory && selectedLead.aiAnalysis.scoreHistory.length > 0 ? (
                        selectedLead.aiAnalysis.scoreHistory.map((item, idx) => (
                          <div key={idx} className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1.5">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-xs font-bold">Score: {item.score}/100</span>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${item.priority === 'High' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>{item.priority} Priority</span>
                              </div>
                              <span className="text-[10px] text-slate-500">{item.timestamp}</span>
                            </div>
                            <p className="text-[11px] text-slate-300">{item.reason}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-slate-500 py-4">No historical scoring records found.</p>
                      )}
                    </div>
                  </div>
                )
              ) : (
                <div className="py-12 text-center space-y-3">
                  <Brain className="w-12 h-12 text-indigo-400 mx-auto animate-pulse" />
                  <p className="text-xs text-slate-400">Click the button above to generate deterministic AI lead score and explainability breakdown.</p>
                </div>
              )}
            </>
          ) : (
            <p className="text-xs text-slate-400 text-center py-12">Select a lead from the list to view scoring.</p>
          )}
        </div>
      </div>
    </div>
  );
};
