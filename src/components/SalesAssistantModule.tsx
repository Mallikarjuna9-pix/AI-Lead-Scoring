import React, { useState } from 'react';
import { MessageSquare, Sparkles, Send, Bot, User, Zap, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Lead } from '../types';

interface SalesAssistantModuleProps {
  leads: Lead[];
  onUpdateLeadStatus?: (leadId: string, newStatus: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  actionSuggestion?: {
    type: 'update_status' | 'send_message';
    leadId: string;
    targetStatus?: string;
    description: string;
  };
}

export const SalesAssistantModule: React.FC<SalesAssistantModuleProps> = ({ leads, onUpdateLeadStatus }) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>('all');
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      content: 'Hello! I am your SmartLead AI conversational business sales agent. I have secure access to your authenticated pipeline data. Ask me to find highest-priority leads, analyze customers, identify neglected prospects, or generate sales strategies.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [approvalModalAction, setApprovalModalAction] = useState<any | null>(null);

  const selectedLead = leads.find((l) => l.id === selectedLeadId);

  const naturalLanguagePrompts = [
    'Find my highest-priority leads',
    'Which leads need follow-up?',
    'Identify neglected leads in pipeline',
    'Suggest how to improve lead conversion',
    'Create a sales strategy for my business',
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/sales-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          leadContext: selectedLead || leads,
        }),
      });
      const data = await res.json();
      
      let actionSuggestion = undefined;
      // If user asks about follow up or status change, suggest secure action requiring approval
      if (text.toLowerCase().includes('follow-up') || text.toLowerCase().includes('priority')) {
        const target = leads.find(l => l.aiAnalysis?.priority === 'High') || leads[0];
        if (target) {
          actionSuggestion = {
            type: 'update_status' as const,
            leadId: target.id,
            targetStatus: 'Contacted',
            description: `Update status of ${target.name} (${target.company}) to Contacted after sending recommended follow-up.`
          };
        }
      }

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: data.reply || "I've analyzed your request based on your actual Firestore records.",
        actionSuggestion,
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'model',
          content: 'Sorry, I encountered an error communicating with the Gemini AI service. Please check your network connection.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const executeApprovedAction = (action: any) => {
    if (action.type === 'update_status' && onUpdateLeadStatus) {
      onUpdateLeadStatus(action.leadId, action.targetStatus || 'Contacted');
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'model',
          content: `Action successfully executed with your approval: Lead record updated in secure database.`,
        },
      ]);
    }
    setApprovalModalAction(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-indigo-400" />
            <span>AI Conversational Sales Agent</span>
          </h2>
          <p className="text-xs text-slate-400">
            Natural language intelligence agent with secure access to your Firestore pipeline data and human-in-the-loop approval safeguards.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Context Focus:</span>
          <select
            value={selectedLeadId}
            onChange={(e) => setSelectedLeadId(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
          >
            <option value="all">Entire Pipeline ({leads.length} Leads)</option>
            {leads.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name} ({l.company})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Chat Container */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-lg backdrop-blur-sm flex flex-col h-[580px] overflow-hidden">
        {/* Messages Feed */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    isUser
                      ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md'
                      : 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className="space-y-2 max-w-[80%]">
                  <div
                    className={`p-4 rounded-2xl text-xs leading-relaxed ${
                      isUser
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                        : 'bg-slate-950 border border-slate-800 text-slate-200'
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Action Request Approval Card */}
                  {msg.actionSuggestion && (
                    <div className="p-3 bg-indigo-950/80 border border-indigo-500/40 rounded-xl space-y-2">
                      <div className="flex items-center space-x-1.5 text-indigo-300 text-[11px] font-bold">
                        <ShieldCheck className="w-4 h-4 text-amber-400" />
                        <span>Action Approval Required</span>
                      </div>
                      <p className="text-[11px] text-slate-300">{msg.actionSuggestion.description}</p>
                      <div className="flex space-x-2 pt-1">
                        <button
                          onClick={() => setApprovalModalAction(msg.actionSuggestion)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold rounded-lg shadow-sm transition-all"
                        >
                          Approve & Execute Action
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {isLoading && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
                <Bot className="w-4 h-4 animate-pulse" />
              </div>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-400 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 animate-spin text-indigo-400" />
                <span>SmartLead AI agent is querying secure database records...</span>
              </div>
            </div>
          )}
        </div>

        {/* Natural Language Prompt Chips */}
        <div className="px-6 py-3 bg-slate-950/60 border-t border-slate-800 flex flex-wrap gap-2">
          {naturalLanguagePrompts.map((promptText, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(promptText)}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/50 text-slate-300 text-[11px] rounded-lg transition-colors flex items-center space-x-1.5"
            >
              <Zap className="w-3 h-3 text-indigo-400" />
              <span>{promptText}</span>
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center space-x-3">
          <input
            type="text"
            placeholder="Ask anything in natural language (e.g. 'Find my highest-priority leads', 'Why is this customer unlikely to buy?')..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={isLoading || !inputMessage.trim()}
            className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50 flex items-center space-x-2"
          >
            <span>Ask AI</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Approval Modal */}
      {approvalModalAction && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>Security Safeguard: Human Approval Required</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {approvalModalAction.description}
            </p>
            <p className="text-[11px] text-slate-500">
              AI Lead Scoring requires your explicit approval before modifying records or sending communications to customers.
            </p>
            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => setApprovalModalAction(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => executeApprovedAction(approvalModalAction)}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
              >
                Approve & Execute
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
