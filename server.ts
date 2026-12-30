import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { db } from './server/db';
import { InterviewExperience, Verdict } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI client if key is available
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;
if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// -------------------------------------------------------------------
// API ROUTES
// -------------------------------------------------------------------

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth: Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const users = db.getUsers();
  const user = users.find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase()
  );

  // Demo user check (sameer/sameer) or seeded user
  if (username.trim().toLowerCase() === 'sameer' && password === 'sameer') {
    return res.json({
      user: {
        id: 'u-sameer',
        username: 'sameer',
        name: 'Sameer Ali',
      },
      token: 'demo-token-sameer-12345'
    });
  }

  if (!user) {
    return res.status(401).json({ error: 'Invalid username or password. Try demo credentials: sameer / sameer' });
  }

  return res.json({
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
    },
    token: `demo-token-${user.id}`
  });
});

// Auth: Register
app.post('/api/auth/register', (req, res) => {
  const { username, password, name } = req.body;

  if (!username || !password || !name) {
    return res.status(400).json({ error: 'Name, username, and password are required.' });
  }

  const users = db.getUsers();
  if (users.some((u) => u.username.toLowerCase() === username.trim().toLowerCase())) {
    return res.status(400).json({ error: 'Username is already taken. Please choose another.' });
  }

  const newUser = {
    id: `u-${Date.now()}`,
    username: username.trim().toLowerCase(),
    name: name.trim()
  };

  db.addUser(newUser);

  return res.status(201).json({
    user: newUser,
    token: `demo-token-${newUser.id}`
  });
});

// Get Experiences (Feed with filters and sorting)
app.get('/api/experiences', (req, res) => {
  let experiences = db.getExperiences();
  const { search, category, verdict, outcome, verifiedOnly, sortBy, userId } = req.query;

  if (userId && typeof userId === 'string') {
    experiences = experiences.filter((e) => e.userId === userId);
  }

  if (search && typeof search === 'string') {
    const term = search.toLowerCase();
    experiences = experiences.filter(
      (e) =>
        e.companyName.toLowerCase().includes(term) ||
        e.role.toLowerCase().includes(term) ||
        e.candidateBackground.toLowerCase().includes(term) ||
        e.prepTips.toLowerCase().includes(term) ||
        (e.salary && e.salary.toLowerCase().includes(term))
    );
  }

  if (category && category !== 'All') {
    experiences = experiences.filter((e) => e.industryCategory === category);
  }

  if (verdict && verdict !== 'All') {
    experiences = experiences.filter((e) => e.verdict === verdict);
  }

  if (outcome && outcome !== 'All') {
    experiences = experiences.filter((e) => e.outcome === outcome);
  }

  if (verifiedOnly === 'true') {
    experiences = experiences.filter((e) => e.isVerified);
  }

  // Sorting logic
  if (sortBy === 'helpful') {
    experiences.sort((a, b) => (b.helpfulCount || 0) - (a.helpfulCount || 0));
  } else if (sortBy === 'difficulty') {
    experiences.sort((a, b) => b.difficultyRating - a.difficultyRating);
  } else {
    // Default recent
    experiences.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  res.json({ experiences, total: experiences.length });
});

// Get Single Experience by ID
app.get('/api/experiences/:id', (req, res) => {
  const exp = db.getExperienceById(req.params.id);
  if (!exp) {
    return res.status(404).json({ error: 'Interview experience not found.' });
  }
  res.json(exp);
});

// Create New Experience
app.post('/api/experiences', (req, res) => {
  const body = req.body;

  if (!body.companyName || !body.role || !body.industryCategory) {
    return res.status(400).json({ error: 'Company Name, Role, and Industry Category are required.' });
  }

  const newExp: InterviewExperience = {
    id: `exp-${Date.now()}`,
    userId: body.userId || 'u-sameer',
    userName: body.userName || 'Sameer Ali',
    companyName: body.companyName,
    role: body.role,
    industryCategory: body.industryCategory,
    candidateBackground: body.candidateBackground || 'Candidate',
    salary: body.salary || '',
    interviewRounds: body.interviewRounds || [],
    prepTips: body.prepTips || '',
    difficultyRating: Number(body.difficultyRating) || 3,
    outcome: body.outcome || 'Selected',
    verdict: body.verdict || 'Worth Joining',
    benefits: body.benefits || [],
    pros: body.pros || [],
    cons: body.cons || [],
    aiSummary: body.aiSummary || '',
    isVerified: false, // New submissions default unverified
    createdAt: new Date().toISOString(),
    helpfulCount: 0
  };

  const saved = db.addExperience(newExp);
  res.status(201).json(saved);
});

// Upvote / Helpful count
app.post('/api/experiences/:id/vote', (req, res) => {
  const updated = db.incrementHelpful(req.params.id);
  if (!updated) {
    return res.status(404).json({ error: 'Experience not found.' });
  }
  res.json(updated);
});

// -------------------------------------------------------------------
// GEMINI AI INTEGRATIONS
// -------------------------------------------------------------------

// AI Feature 1: AI Interview Prep Assistant
app.post('/api/ai/prep-assistant', async (req, res) => {
  try {
    const { experienceId, userQuestion } = req.body;

    if (!userQuestion) {
      return res.status(400).json({ error: 'Question is required.' });
    }

    const exp = db.getExperienceById(experienceId);
    if (!exp) {
      return res.status(404).json({ error: 'Interview experience context not found.' });
    }

    // Build context
    const roundsText = exp.interviewRounds
      .map(
        (r, idx) =>
          `Round ${idx + 1} (${r.roundName}): ${r.description}. Questions: ${r.questionsAsked.join('; ')}`
      )
      .join('\n');

    const prompt = `You are the InterviewLens AI Assistant, an expert career mentor. You are grounding your answer on a real candidate's actual interview experience at ${exp.companyName} for the role of ${exp.role}.

EXPERIENCE DETAILS:
Company: ${exp.companyName}
Role: ${exp.role}
Candidate Background: ${exp.candidateBackground}
Difficulty Rating: ${exp.difficultyRating}/5
Outcome: ${exp.outcome}
Verdict on Joining: ${exp.verdict}
Interview Rounds:
${roundsText}

Candidate Prep Tips:
${exp.prepTips}

Pros of Working Here: ${exp.pros.join(', ')}
Cons of Working Here: ${exp.cons.join(', ')}
Benefits: ${exp.benefits.join(', ')}

USER QUESTION: "${userQuestion}"

INSTRUCTIONS:
1. Provide a direct, actionable, encouraging answer tailored specifically to ${exp.companyName} and this role.
2. Highlight specific technical/HR topics mentioned in this experience (e.g. OOP pillars, pseudocode, DSA, aptitude shortcuts).
3. If asked about post-joining reality or work culture, cite the candidate's pros/cons and benefits.
4. Keep the response well-formatted with bullet points and clear headings. Avoid generic fluff.`;

    if (aiClient) {
      const response = await aiClient.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      const text = response.text || 'I analyzed this experience and provided candidate guidance.';
      return res.json({ answer: text });
    } else {
      // Fallback response if GEMINI_API_KEY is not set in environment
      const fallbackAnswer = `### 🎯 Targeted Advice for ${exp.companyName} (${exp.role})

Based on the candidate's real interview experience:

1. **Focus on Core Round Requirements:**
   ${exp.interviewRounds[0] ? `* **${exp.interviewRounds[0].roundName}:** ${exp.interviewRounds[0].description}` : '* Revise core computer science fundamentals and aptitude shortcuts.'}

2. **Key Questions to Prepare:**
   * ${exp.interviewRounds.flatMap(r => r.questionsAsked)[0] || 'Explain your final year project architecture in depth.'}
   * ${exp.interviewRounds.flatMap(r => r.questionsAsked)[1] || 'Explain core OOP pillars with real code examples.'}

3. **Candidate Golden Tip:**
   > "${exp.prepTips}"

4. **Post-Joining Reality:**
   * Verdict: **${exp.verdict}**
   * Top Advantage: ${exp.pros[0] || 'Structured learning environment.'}
   * Potential Drawback: ${exp.cons[0] || 'Allocation depends on project availability.'}`;

      return res.json({ answer: fallbackAnswer });
    }
  } catch (error: any) {
    console.error('Error in AI Prep Assistant:', error);
    res.status(500).json({ error: 'Failed to generate AI answer.', details: error.message });
  }
});

// AI Feature 2: AI Summarizer & Verdict Auto-Suggest (Used during experience submission)
app.post('/api/ai/summarize', async (req, res) => {
  try {
    const { companyName, role, rounds, prepTips, pros, cons, benefits } = req.body;

    const context = `Company: ${companyName || 'Target Company'}
Role: ${role || 'Target Role'}
Rounds: ${JSON.stringify(rounds || [])}
Prep Tips: ${prepTips || ''}
Pros: ${JSON.stringify(pros || [])}
Cons: ${JSON.stringify(cons || [])}
Benefits: ${JSON.stringify(benefits || [])}`;

    const prompt = `Analyze the following interview and job feedback data for a candidate submission:

${context}

Generate a concise response in valid JSON format with two keys:
1. "summary": A 3-4 line clear, professional TL;DR summary highlighting the interview bar, candidate prep key takeaway, and post-joining verdict.
2. "suggestedVerdict": Exactly one of "Worth Joining", "Not Worth Joining", or "Mixed" based on the pros vs cons balance.
3. "verdictReason": A 1-sentence explanation of why this verdict was chosen.

Return ONLY raw JSON.`;

    if (aiClient) {
      const response = await aiClient.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      try {
        const json = JSON.parse(response.text || '{}');
        return res.json({
          summary: json.summary || `Interview experience at ${companyName} for ${role}.`,
          suggestedVerdict: (['Worth Joining', 'Not Worth Joining', 'Mixed'].includes(json.suggestedVerdict) ? json.suggestedVerdict : 'Worth Joining') as Verdict,
          verdictReason: json.verdictReason || 'Balanced based on pros and cons provided.'
        });
      } catch (err) {
        return res.json({
          summary: `Comprehensive breakdown for ${companyName} (${role}). Highlights key technical rounds and work environment tradeoffs.`,
          suggestedVerdict: 'Worth Joining' as Verdict,
          verdictReason: 'Strong learning ecosystem with competitive fresher opportunities.'
        });
      }
    } else {
      // Fallback
      return res.json({
        summary: `Structured interview process at ${companyName || 'Company'} for ${role || 'Role'}. Tests core technical fundamentals, problem-solving speed, and project depth. Post-joining culture offers good learning for early career growth.`,
        suggestedVerdict: (cons && cons.length > pros?.length ? 'Mixed' : 'Worth Joining') as Verdict,
        verdictReason: 'Auto-evaluated based on positive feedback in training and onboarding.'
      });
    }
  } catch (error: any) {
    console.error('Error in AI Summarizer:', error);
    res.status(500).json({ error: 'Failed to generate AI summary.' });
  }
});

// AI Feature 3: AI Similar Experience Recommender
app.post('/api/ai/recommend', async (req, res) => {
  try {
    const { currentExpId } = req.body;
    const allExps = db.getExperiences();
    const currentExp = allExps.find((e) => e.id === currentExpId);

    if (!currentExp) {
      return res.status(404).json({ error: 'Current experience not found.' });
    }

    const otherExps = allExps.filter((e) => e.id !== currentExpId);

    if (otherExps.length === 0) {
      return res.json({ recommendations: [] });
    }

    // Prepare list for AI matching
    const promptList = otherExps.map((e) => ({
      id: e.id,
      company: e.companyName,
      role: e.role,
      category: e.industryCategory,
      verdict: e.verdict
    }));

    const prompt = `Current Experience:
Company: ${currentExp.companyName}, Role: ${currentExp.role}, Industry: ${currentExp.industryCategory}, Verdict: ${currentExp.verdict}

Available Other Experiences:
${JSON.stringify(promptList)}

Select the top 2 most relevant experiences for someone interested in ${currentExp.companyName} (${currentExp.role}).
Return a JSON array of objects with:
- "id": string matching the ID
- "aiReason": a short 1-sentence explanation of why this experience is highly relevant (e.g., similar IT fresher recruitment track or contrasting post-joining verdict).

Return ONLY raw JSON array.`;

    if (aiClient) {
      const response = await aiClient.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      try {
        const parsed = JSON.parse(response.text || '[]');
        const recommendations = parsed.map((item: any) => {
          const matchedExp = otherExps.find((e) => e.id === item.id);
          return matchedExp ? { ...matchedExp, aiReason: item.aiReason } : null;
        }).filter(Boolean);

        return res.json({ recommendations });
      } catch (e) {
        // Fallback matching
        const fallbacks = otherExps.slice(0, 2).map((exp) => ({
          ...exp,
          aiReason: `Relevant comparison in ${exp.industryCategory} with a ${exp.verdict} rating.`
        }));
        return res.json({ recommendations: fallbacks });
      }
    } else {
      // Fallback recommendations when GEMINI_API_KEY is not set
      const sameCategory = otherExps.filter((e) => e.industryCategory === currentExp.industryCategory);
      const chosen = sameCategory.length >= 2 ? sameCategory.slice(0, 2) : otherExps.slice(0, 2);

      const recommendations = chosen.map((exp) => ({
        ...exp,
        aiReason: exp.industryCategory === currentExp.industryCategory
          ? `Similar ${exp.industryCategory} fresher hiring process with candidate insights.`
          : `Contrasting experience in ${exp.industryCategory} for perspective on joining culture.`
      }));

      return res.json({ recommendations });
    }
  } catch (error: any) {
    console.error('Error in AI Recommender:', error);
    try {
      const allExps = db.getExperiences();
      const otherExps = allExps.filter((e) => e.id !== req.body?.currentExpId);
      const fallbacks = otherExps.slice(0, 2).map((exp) => ({
        ...exp,
        aiReason: `Relevant comparison in ${exp.industryCategory}.`
      }));
      return res.json({ recommendations: fallbacks });
    } catch {
      return res.json({ recommendations: [] });
    }
  }
});

// -------------------------------------------------------------------
// VITE / STATIC SERVING
// -------------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Interview Insights server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
