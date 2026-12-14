import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { AuthModal } from './components/AuthModal';
import { DashboardModule } from './components/DashboardModule';
import { LeadsModule } from './components/LeadsModule';
import { LeadScoringModule } from './components/LeadScoringModule';
import { FollowUpGeneratorModule } from './components/FollowUpGeneratorModule';
import { SalesAssistantModule } from './components/SalesAssistantModule';
import { AnalyticsModule } from './components/AnalyticsModule';
import { GrowthIntelligenceModule } from './components/GrowthIntelligenceModule';
import { initialDemoLeads } from './data/demoLeads';
import { Lead, UserProfile, ActivityItem } from './types';
import { X, Sparkles } from 'lucide-react';

export default function App() {
  const [isLoadingSplash, setIsLoadingSplash] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingSplash(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>({
    name: 'Alex Morgan',
    email: 'alex.morgan@growthdynamics.io',
    company: 'Growth Dynamics Inc.',
    role: 'VP of Sales',
    workspaceId: 'ws-smartlead-001',
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [leads, setLeads] = useState<Lead[]>(initialDemoLeads);
  const [isScoringLoading, setIsScoringLoading] = useState(false);
  const [activities, setActivities] = useState<ActivityItem[]>([
    {
      id: 'act-1',
      timestamp: '10 mins ago',
      title: 'Gemini AI Model Calibrated',
      description: 'Successfully connected conversion prediction engine to active pipeline.',
      type: 'ai_strategy',
    },
    {
      id: 'act-2',
      timestamp: '2 hours ago',
      title: 'High Priority Lead Added',
      description: 'Elena Rostova (Nexus Cloud Infrastructure) scored 96/100.',
      type: 'lead_added',
    },
    {
      id: 'act-3',
      timestamp: 'Yesterday',
      title: 'Deal Won',
      description: 'Zoe Koutrakis (Athena Luxury Travel) converted to Won status.',
      type: 'conversion',
    },
  ]);

  // Load from localStorage on mount if available
  useEffect(() => {
    const savedLeads = localStorage.getItem('smartlead_ai_leads');
    if (savedLeads) {
      try {
        setLeads(JSON.parse(savedLeads));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('smartlead_ai_leads', JSON.stringify(leads));
  }, [leads]);

  const handleToggleDemoMode = () => {
    if (!isDemoMode) {
      setLeads(initialDemoLeads);
      setIsDemoMode(true);
      addActivity('Demo Mode Restored', 'Loaded 15 realistic fictional sample leads across diverse industries.', 'ai_strategy');
    } else {
      setIsDemoMode(false);
      addActivity('Live Workspace Switched', 'Switched to clean live workspace session.', 'lead_added');
    }
  };

  const handleResetDemoData = () => {
    setLeads(initialDemoLeads);
    setIsDemoMode(true);
    addActivity('Demo Data Reset', 'Reset 15 sample leads to original demo state.', 'ai_strategy');
  };

  const addActivity = (title: string, description: string, type: ActivityItem['type']) => {
    const newAct: ActivityItem = {
      id: `act-${Date.now()}`,
      timestamp: 'Just now',
      title,
      description,
      type,
    };
    setActivities((prev) => [newAct, ...prev.slice(0, 15)]);
  };

  const handleAddLead = (leadData: Omit<Lead, 'id'>) => {
    const newLead: Lead = {
      ...leadData,
      id: `lead-${Date.now()}`,
      isDemo: false,
    };
    setLeads((prev) => [newLead, ...prev]);
    addActivity('Lead Added', `Added ${newLead.name} from ${newLead.company}.`, 'lead_added');
  };

  const handleUpdateLead = (updatedLead: Lead) => {
    setLeads((prev) => prev.map((l) => (l.id === updatedLead.id ? updatedLead : l)));
    addActivity('Lead Updated', `Updated records for ${updatedLead.name} (${updatedLead.company}).`, 'status_changed');
  };

  const handleDeleteLead = (id: string) => {
    const leadToDelete = leads.find((l) => l.id === id);
    setLeads((prev) => prev.filter((l) => l.id !== id));
    if (leadToDelete) {
      addActivity('Lead Deleted', `Removed lead ${leadToDelete.name} from pipeline.`, 'lead_added');
    }
  };

  const handleImportLeads = (newLeads: Lead[]) => {
    setLeads((prev) => [...newLeads, ...prev]);
    addActivity('CSV Batch Imported', `Successfully imported ${newLeads.length} lead records.`, 'lead_added');
  };

  const handleScoreLeadWithAI = async (leadToScore: Lead) => {
    setIsScoringLoading(true);
    try {
      const res = await fetch('/api/ai/score-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead: leadToScore,
          existingHistory: leadToScore.aiAnalysis?.scoreHistory,
        }),
      });
      const analysis = await res.json();

      const updated = {
        ...leadToScore,
        aiAnalysis: analysis,
      };

      handleUpdateLead(updated);
      addActivity('Gemini AI Score Generated', `${leadToScore.name} scored ${analysis.score}/100 (${analysis.priority} Priority).`, 'score_updated');
    } catch (err) {
      console.error('Scoring error:', err);
    } finally {
      setIsScoringLoading(false);
    }
  };

  const handleUpdateLeadStatus = (leadId: string, newStatus: string) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus as any } : l))
    );
    addActivity('AI Agent Status Update', `Updated lead status to ${newStatus} via AI Agent recommendation.`, 'status_changed');
  };

  const highPriorityCount = leads.filter(
    (l) => l.aiAnalysis?.priority === 'High' || l.engagementLevel === 'VIP'
  ).length;

  const renderActiveModule = () => (
    <>
      {activeTab === 'dashboard' && (
        <DashboardModule
          leads={leads}
          activities={activities}
          isDemoMode={isDemoMode}
          onNavigate={setActiveTab}
        />
      )}
      {activeTab === 'leads' && (
        <LeadsModule
          leads={leads}
          onAddLead={handleAddLead}
          onUpdateLead={handleUpdateLead}
          onDeleteLead={handleDeleteLead}
          onScoreLeadWithAI={handleScoreLeadWithAI}
          onImportLeads={handleImportLeads}
        />
      )}
      {activeTab === 'scoring' && (
        <LeadScoringModule
          leads={leads}
          onScoreLead={handleScoreLeadWithAI}
          isLoading={isScoringLoading}
        />
      )}
      {activeTab === 'conversion' && (
        <LeadScoringModule
          leads={leads}
          onScoreLead={handleScoreLeadWithAI}
          isLoading={isScoringLoading}
        />
      )}
      {activeTab === 'assistant' && (
        <SalesAssistantModule leads={leads} onUpdateLeadStatus={handleUpdateLeadStatus} />
      )}
      {activeTab === 'followup' && <FollowUpGeneratorModule leads={leads} />}
      {activeTab === 'analytics' && <AnalyticsModule leads={leads} />}
      {activeTab === 'growth' && <GrowthIntelligenceModule />}
    </>
  );

  if (isLoadingSplash) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white p-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 flex items-center justify-center shadow-2xl shadow-indigo-500/50 animate-bounce mb-4">
          <Sparkles className="w-8 h-8 text-white animate-pulse" />
        </div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-transparent">
          AI Lead Scoring
        </h1>
        <p className="text-xs text-slate-400 mt-2">Initializing Intelligent Sales Intelligence & Gemini Engine...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navbar */}
      <Navbar
        user={user}
        isDemoMode={isDemoMode}
        onToggleDemoMode={handleToggleDemoMode}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={() => {
          setUser(null);
          setIsAuthModalOpen(true);
        }}
        onResetDemoData={handleResetDemoData}
      />

      {/* Main Layout Container */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex shrink-0">
          <Sidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            leadCount={leads.length}
            highPriorityCount={highPriorityCount}
          />
        </div>

        {/* Mobile Slide-over Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex md:hidden">
            <div className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col h-full shadow-2xl relative animate-in slide-in-from-left duration-200">
              <div className="p-4 flex items-center justify-between border-b border-slate-800">
                <span className="font-bold text-white text-sm">Navigation Menu</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <Sidebar
                  activeTab={activeTab}
                  onTabChange={(tab) => {
                    setActiveTab(tab);
                    setIsMobileMenuOpen(false);
                  }}
                  leadCount={leads.length}
                  highPriorityCount={highPriorityCount}
                />
              </div>
            </div>
            <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)} />
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 w-full flex flex-col justify-between">
          <div className="max-w-7xl mx-auto w-full">{renderActiveModule()}</div>
          <footer className="py-6 text-center text-xs text-slate-500 border-t border-slate-800/80 mt-12">
            AI Lead Scoring©2026
          </footer>
        </main>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={(profile) => {
          setUser(profile);
          addActivity('Secure Workspace Initialized', `User ${profile.name} logged in via Google Workspace.`, 'ai_strategy');
        }}
      />
    </div>
  );
}
