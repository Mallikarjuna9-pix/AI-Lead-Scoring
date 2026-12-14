import React, { useState } from 'react';
import { Send, Mail, MessageSquare, Phone, Calendar, Sparkles, Copy, Check, Edit3 } from 'lucide-react';
import { Lead } from '../types';

interface FollowUpGeneratorModuleProps {
  leads: Lead[];
}

type ChannelType = 'email' | 'whatsapp' | 'sms' | 'meeting';

export const FollowUpGeneratorModule: React.FC<FollowUpGeneratorModuleProps> = ({ leads }) => {
  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id || '');
  const [channel, setChannel] = useState<ChannelType>('email');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isApproved, setIsApproved] = useState(false);

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || leads[0];

  const handleGenerateDraft = async () => {
    if (!selectedLead) return;
    setIsLoading(true);
    setCopied(false);
    setIsApproved(false);

    try {
      const res = await fetch('/api/ai/generate-followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead: selectedLead, channel }),
      });
      const data = await res.json();
      setSubject(data.subject || '');
      setContent(data.content || '');
    } catch (err) {
      console.error(err);
      setSubject(`Follow-up with ${selectedLead.company}`);
      setContent(`Hi ${selectedLead.name},\n\nFollowing up on your interest in our solutions.\n\nBest,\nSales Team`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(subject ? `Subject: ${subject}\n\n${content}` : content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Send className="w-6 h-6 text-indigo-400" />
          <span>Smart Follow-Up Generator</span>
        </h2>
        <p className="text-xs text-slate-400">
          Generate highly personalized multi-channel outreach drafts. Edit, approve, and copy before sending.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm lg:col-span-1 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Select Target Lead</label>
            <select
              value={selectedLeadId}
              onChange={(e) => {
                setSelectedLeadId(e.target.value);
                setSubject('');
                setContent('');
                setIsApproved(false);
              }}
              className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-indigo-500"
            >
              {leads.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.company})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">Outreach Channel</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setChannel('email')}
                className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-center space-x-2 transition-all ${
                  channel === 'email'
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Email Draft</span>
              </button>

              <button
                onClick={() => setChannel('whatsapp')}
                className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-center space-x-2 transition-all ${
                  channel === 'whatsapp'
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={() => setChannel('sms')}
                className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-center space-x-2 transition-all ${
                  channel === 'sms'
                    ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>SMS Message</span>
              </button>

              <button
                onClick={() => setChannel('meeting')}
                className={`p-3 rounded-xl border text-xs font-medium flex items-center justify-center space-x-2 transition-all ${
                  channel === 'meeting'
                    ? 'bg-violet-600 text-white border-violet-500 shadow-md'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Meeting Invite</span>
              </button>
            </div>
          </div>

          <button
            onClick={handleGenerateDraft}
            disabled={isLoading || !selectedLead}
            className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Generating Draft...' : 'Generate AI Follow-Up'}</span>
          </button>
        </div>

        {/* Editor & Preview Panel */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg backdrop-blur-sm lg:col-span-2 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Edit3 className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Editable Message Studio
                </span>
              </div>
              {isApproved && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1">
                  <Check className="w-3 h-3" />
                  <span>Approved & Ready</span>
                </span>
              )}
            </div>

            {channel === 'email' && (
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Email Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject line..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Message Content (Editable)</label>
              <textarea
                rows={9}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Click 'Generate AI Follow-Up' or type your draft here..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 resize-none font-sans leading-relaxed"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <button
              onClick={() => setIsApproved(!isApproved)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                isApproved
                  ? 'bg-slate-800 text-slate-300 border border-slate-700'
                  : 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600/30'
              }`}
            >
              {isApproved ? 'Revoke Approval' : 'Approve Draft'}
            </button>

            <button
              onClick={handleCopy}
              disabled={!content}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all disabled:opacity-50"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy to Clipboard'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
