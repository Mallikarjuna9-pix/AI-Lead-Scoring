import React, { useState } from 'react';
import { Rocket, Sparkles, Target, CheckCircle2, DollarSign, Users, Zap } from 'lucide-react';
import { GrowthStrategyResult } from '../types';

export const GrowthIntelligenceModule: React.FC = () => {
  const [objective, setObjective] = useState('Scale enterprise B2B SaaS revenue by 150% in Q1');
  const [budget, setBudget] = useState('$50,000 / quarter');
  const [targetAudience, setTargetAudience] = useState('VP of Sales, CTOs, and Founders of mid-market tech companies');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GrowthStrategyResult | null>({
    growthStrategy: 'Implement automated AI lead scoring combined with targeted multi-channel LinkedIn and outbound email campaigns to accelerate deal velocity.',
    targetCustomerProfile: 'Mid-market tech decision makers managing 50+ sales reps with an annual software budget exceeding $30,000.',
    leadGenRecommendations: [
      'Launch interactive ROI calculator gated lead magnets',
      'Run personalized video email sequences for high-value accounts',
      'Host monthly executive webinars on sales automation best practices'
    ],
    followUpPlan: 'Instant notification on lead engagement with automated 15-minute response SLA using SmartLead AI follow-up generator.'
  });

  const handleGenerateStrategy = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/growth-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ objective, budget, targetAudience }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Rocket className="w-6 h-6 text-indigo-400" />
          <span>AI Growth Intelligence & Strategy Planner</span>
        </h2>
        <p className="text-xs text-slate-400">
          Describe your business objectives and target audience to generate custom B2B growth blueprints powered by Gemini AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm lg:col-span-1">
          <form onSubmit={handleGenerateStrategy} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Business Objective</label>
              <textarea
                rows={3}
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Marketing / Sales Budget</label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Target Audience</label>
              <textarea
                rows={2}
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Generating Strategy...' : 'Generate Growth Blueprint'}</span>
            </button>
          </form>
        </div>

        {/* Strategy Results */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm lg:col-span-2 space-y-6">
          {result ? (
            <div className="space-y-6">
              {/* Growth Strategy */}
              <div className="p-4 bg-slate-950/80 border border-indigo-500/30 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                  <Zap className="w-4 h-4" />
                  <span>Strategic Growth Blueprint</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{result.growthStrategy}</p>
              </div>

              {/* Target Customer Profile */}
              <div className="p-4 bg-slate-950/80 border border-blue-500/30 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
                  <Users className="w-4 h-4" />
                  <span>Target Customer Profile (ICP)</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{result.targetCustomerProfile}</p>
              </div>

              {/* Lead Gen Recommendations */}
              <div className="p-4 bg-slate-950/80 border border-emerald-500/30 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Target className="w-4 h-4" />
                  <span>Lead Generation Recommendations</span>
                </div>
                <ul className="space-y-2">
                  {result.leadGenRecommendations.map((rec, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Follow-Up Plan */}
              <div className="p-4 bg-slate-950/80 border border-violet-500/30 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-violet-400 text-xs font-bold uppercase tracking-wider">
                  <Rocket className="w-4 h-4" />
                  <span>Actionable Follow-Up Plan</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{result.followUpPlan}</p>
              </div>
            </div>
          ) : (
            <div className="py-24 text-center space-y-3">
              <Rocket className="w-12 h-12 text-indigo-400 mx-auto animate-bounce" />
              <p className="text-xs text-slate-400">Fill out your objectives on the left to generate AI growth intelligence.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
