export type EngagementLevel = 'Cold' | 'Warm' | 'Hot' | 'VIP';
export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';
export type LeadPriority = 'High' | 'Medium' | 'Low';

export interface ScoreHistoryItem {
  timestamp: string;
  score: number;
  priority: LeadPriority;
  reason: string;
}

export interface AIAnalysis {
  score: number;
  priority: LeadPriority;
  reason: string;
  positiveSignals: string[];
  missingInfo: string[];
  riskFactors: string[];
  recommendedAction: string;
  heuristicScoreLabel?: string;
  conversionProbability?: number;
  scoreHistory?: ScoreHistoryItem[];
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  source: string;
  budget: string;
  interests: string;
  engagementLevel: EngagementLevel;
  requirements: string;
  enquiryDate: string;
  lastInteraction: string;
  status: LeadStatus;
  isDemo?: boolean;
  aiAnalysis?: AIAnalysis;
}

export interface UserProfile {
  name: string;
  email: string;
  company: string;
  role: string;
  workspaceId: string;
  avatarUrl?: string;
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  type: 'lead_added' | 'score_updated' | 'status_changed' | 'conversion' | 'ai_strategy';
}

export interface GrowthStrategyResult {
  growthStrategy: string;
  targetCustomerProfile: string;
  leadGenRecommendations: string[];
  followUpPlan: string;
}
