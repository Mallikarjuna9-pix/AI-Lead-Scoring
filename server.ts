import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '10mb' }));

// Initialize Google GenAI SDK
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper for deterministic fallback scoring based on lead attributes
function calculateDeterministicScore(lead: any): { score: number; priority: 'High' | 'Medium' | 'Low'; reason: string; positiveSignals: string[]; missingInfo: string[]; riskFactors: string[]; recommendedAction: string } {
  let baseScore = 50;
  
  // Budget analysis
  const budgetStr = lead.budget || '';
  const budgetNum = parseInt(budgetStr.replace(/[^0-9]/g, '')) || 10000;
  if (budgetNum >= 50000) baseScore += 25;
  else if (budgetNum >= 25000) baseScore += 18;
  else if (budgetNum >= 10000) baseScore += 10;
  else baseScore += 5;

  // Engagement level analysis
  if (lead.engagementLevel === 'VIP') baseScore += 20;
  else if (lead.engagementLevel === 'Hot') baseScore += 15;
  else if (lead.engagementLevel === 'Warm') baseScore += 8;
  else baseScore += 2;

  // Requirements completeness
  if (lead.requirements && lead.requirements.length > 40) baseScore += 10;
  else baseScore -= 5;

  const finalScore = Math.min(98, Math.max(20, baseScore));
  const priority = finalScore >= 80 ? 'High' : finalScore >= 60 ? 'Medium' : 'Low';

  return {
    score: finalScore,
    priority,
    reason: `Deterministic heuristic analysis based on budget (${lead.budget}), engagement tier (${lead.engagementLevel}), and requirement clarity.`,
    positiveSignals: [
      `Specified budget of ${lead.budget}`,
      `Engagement level evaluated as ${lead.engagementLevel}`,
      `Industry alignment with ${lead.industry}`
    ],
    missingInfo: [
      'Exact implementation timeline or go-live date',
      'Confirmation of primary budget sign-off authority'
    ],
    riskFactors: [
      'Standard competitive evaluation in sector',
      lead.requirements ? 'Scope needs technical validation' : 'Requirements lack specific technical depth'
    ],
    recommendedAction: `Schedule a discovery session with ${lead.name} at ${lead.company} to confirm timeline and requirements.`
  };
}

// API Routes
app.post('/api/ai/score-lead', async (req, res) => {
  try {
    const { lead, existingHistory } = req.body;
    if (!lead) {
      return res.status(400).json({ error: 'Lead data is required' });
    }

    let analysisData: any;

    if (!apiKey) {
      analysisData = calculateDeterministicScore(lead);
    } else {
      try {
        const prompt = `You are SmartLead AI, an advanced B2B sales intelligence and heuristic lead scoring engine.
Analyze the following lead and return a strict JSON object with NO markdown formatting (no \`\`\`json ... \`\`\`), containing exactly these keys:
- "score": number (0 to 100, deterministic based on attributes)
- "priority": string ("High", "Medium", or "Low")
- "reason": string (detailed explanation for why the lead received this score based on budget, requirements, engagement, and source)
- "positiveSignals": array of strings (buying signals found)
- "missingInfo": array of strings (important missing information to request)
- "riskFactors": array of strings (negative buying signals or risk factors)
- "recommendedAction": string (next best sales action)

Lead Data:
Name: ${lead.name}
Company: ${lead.company}
Industry: ${lead.industry}
Source: ${lead.source}
Budget: ${lead.budget}
Interests: ${lead.interests}
Engagement Level: ${lead.engagementLevel}
Requirements: ${lead.requirements}
Status: ${lead.status}
`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.5-flash-lite',
          contents: prompt,
        });

        const text = response.text || '';
        const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
        analysisData = JSON.parse(cleanJson);
      } catch (geminiErr) {
        console.warn('Gemini API call failed, falling back to deterministic scoring:', geminiErr);
        analysisData = calculateDeterministicScore(lead);
      }
    }

    // Append score history
    const nowTimestamp = new Date().toLocaleString();
    const newHistoryItem = {
      timestamp: nowTimestamp,
      score: analysisData.score,
      priority: analysisData.priority,
      reason: analysisData.reason,
    };

    const updatedHistory = existingHistory && Array.isArray(existingHistory)
      ? [newHistoryItem, ...existingHistory]
      : [newHistoryItem];

    const finalResponse = {
      ...analysisData,
      heuristicScoreLabel: 'Heuristic Lead-Priority Score (Deterministic & Explainable)',
      scoreHistory: updatedHistory,
    };

    res.json(finalResponse);
  } catch (err: any) {
    console.error('Lead scoring error:', err);
    const fallback = calculateDeterministicScore(req.body?.lead || {});
    res.json({
      ...fallback,
      heuristicScoreLabel: 'Heuristic Lead-Priority Score (Deterministic Fallback)',
      scoreHistory: [{ timestamp: new Date().toLocaleString(), score: fallback.score, priority: fallback.priority, reason: fallback.reason }]
    });
  }
});

app.post('/api/ai/sales-chat', async (req, res) => {
  try {
    const { messages, leadContext } = req.body;
    
    if (!apiKey) {
      return res.json({ reply: "I am SmartLead AI Sales Assistant. Please configure your Gemini API key in AI Studio to enable full conversational intelligence. For now, I recommend reaching out with a personalized product demo." });
    }

    const systemInstruction = `You are SmartLead AI Sales Assistant, an expert B2B sales coach and customer intelligence strategist. You help sales teams analyze leads, explain lead scores, suggest engagement strategies, identify neglected leads, and draft high-converting sales approaches. 
Current Lead Context: ${leadContext ? JSON.stringify(leadContext) : 'General sales session'}`;

    const chatMessages = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: [
        { role: 'user', parts: [{ text: `System Instruction: ${systemInstruction}` }] },
        ...chatMessages
      ]
    });

    res.json({ reply: response.text || "I'm ready to assist with your sales strategy!" });
  } catch (err: any) {
    console.error('Sales chat error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate AI response' });
  }
});

app.post('/api/ai/generate-followup', async (req, res) => {
  try {
    const { lead, channel } = req.body;
    
    if (!apiKey) {
      return res.json({
        subject: `Following up regarding ${lead?.company || 'our solution'}`,
        content: `Hi ${lead?.name || 'there'},\n\nI wanted to follow up on your interest in ${lead?.interests || 'our services'}. Based on your requirements at ${lead?.company}, we have tailored a solution that fits your budget of ${lead?.budget}.\n\nWhen would you be available for a 15-minute sync this week?\n\nBest regards,\nSmartLead AI Sales Team`
      });
    }

    const prompt = `You are SmartLead AI follow-up generator. Generate a professional ${channel} draft for the following lead.
Return a strict JSON object with NO markdown, containing keys:
- "subject": string (or empty for SMS/WhatsApp)
- "content": string (the drafted message)

Lead Details:
Name: ${lead.name}
Company: ${lead.company}
Industry: ${lead.industry}
Interests: ${lead.interests}
Budget: ${lead.budget}
Requirements: ${lead.requirements}
Engagement Level: ${lead.engagementLevel}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    });

    const text = response.text || '';
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(cleanJson);
    res.json(result);
  } catch (err: any) {
    console.error('Followup generator error:', err);
    res.json({
      subject: `Accelerating your project goals at ${req.body?.lead?.company || 'your company'}`,
      content: `Hi ${req.body?.lead?.name || 'there'},\n\nI reviewed your requirements and would love to show you how our platform accelerates ROI.\n\nBest,\nSales Team`
    });
  }
});

app.post('/api/ai/growth-strategy', async (req, res) => {
  try {
    const { objective, budget, targetAudience } = req.body;

    if (!apiKey) {
      return res.json({
        growthStrategy: "Focus on inbound content marketing combined with targeted outbound LinkedIn campaigns.",
        targetCustomerProfile: "Mid-market decision makers in " + (targetAudience || "tech and finance") + " looking for automation.",
        leadGenRecommendations: ["Launch gated whitepapers", "Attend industry webinars", "Offer free AI lead scoring audits"],
        followUpPlan: "Automated 3-touch email cadence over 7 days with personalized case studies."
      });
    }

    const prompt = `You are SmartLead AI Growth Intelligence engine. 
Generate a comprehensive B2B growth strategy for a business with:
- Objective: ${objective}
- Budget: ${budget}
- Target Audience: ${targetAudience}

Return a strict JSON object with NO markdown, containing:
- "growthStrategy": string
- "targetCustomerProfile": string
- "leadGenRecommendations": array of strings (3-4 items)
- "followUpPlan": string
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    });

    const text = response.text || '';
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(cleanJson);
    res.json(result);
  } catch (err: any) {
    console.error('Growth strategy error:', err);
    res.json({
      growthStrategy: "Optimize high-converting channels and implement AI lead scoring to prioritize top tiers.",
      targetCustomerProfile: req.body?.targetAudience || "Enterprise buyers with high growth potential",
      leadGenRecommendations: ["Direct outreach", "Paid LinkedIn ads", "Referral incentives"],
      followUpPlan: "Immediate response within 15 minutes of inbound form submission."
    });
  }
});

// Vite middleware integration for development
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false }
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.resolve(__dirname, 'dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`SmartLead AI running on port ${PORT}`);
});
