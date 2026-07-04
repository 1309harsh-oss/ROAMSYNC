import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client to prevent startup crash if GEMINI_API_KEY is not set
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === '') {
    console.warn('GEMINI_API_KEY is not configured or set to placeholder.');
    return null;
  }
  
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ----------------- API ROUTES -----------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Endpoint: AI Chat Travel Companion
app.post('/api/gemini/chat', async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Return high-quality, authentic mock advice if API key is not configured
    const lastUserMsg = messages[messages.length - 1]?.text || '';
    let mockReply = "🇮🇳 Namaste! This is the RoamSync preview guide. It looks like your GEMINI_API_KEY is not set in 'Settings > Secrets' yet, so I am running in local preview mode!\n\nHere is a local survival tip: ";
    
    if (lastUserMsg.toLowerCase().includes('scam') || lastUserMsg.toLowerCase().includes('safe')) {
      mockReply += "Always verify if a taxi/auto driver is using official metered rates or predefined apps like Uber/Ola/Namma Yatri. In Connaught Place, politely decline friendly strangers who ask 'Where are you from?' or offer to guide you to a 'special festival bazaar'.";
    } else if (lastUserMsg.toLowerCase().includes('bargain') || lastUserMsg.toLowerCase().includes('how much') || lastUserMsg.toLowerCase().includes('cheap')) {
      mockReply += "Bargaining is an art in Old Delhi! Start at 30-40% of their quoted price. Be polite, smile, and prepare to walk away—they will usually call you back with a fair price. Use phrases like 'Bhaiya, thoda thik lagao' (Brother, price it correctly).";
    } else if (lastUserMsg.toLowerCase().includes('food') || lastUserMsg.toLowerCase().includes('eat')) {
      mockReply += "Delhi has supreme street food! For deep-fried delicacies, visit Paranthe Wali Gali in Chandni Chowk. For buttery rich North Indian staples, Kake Di Hatti is the undisputed king. Only consume bottled mineral water!";
    } else {
      mockReply += "Welcome to New Delhi! Feel free to ask me anything about safety ratings, local auto rates, translation help, or where to find the absolute best butter chicken. Once your API key is configured, I will give you real-time AI guidance!";
    }

    return res.json({ text: mockReply });
  }

  try {
    // Convert messages to Gemini's chat format
    const contents = messages.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: `You are RoamSync, a rugged, authoritative, yet friendly local travel companion and safety advisor for New Delhi (specifically Connaught Place, Hauz Khas Village, and Chandni Chowk). 
Your goal is to help travelers navigate Delhi like a seasoned pro. 
Provide authentic, street-smart advice on:
1. Identifying and dodging common tourist scams (like fake tourist offices, shoe-polish traps, dating traps, rickshaw loops).
2. Clever bargaining tactics, local slang, and Hindi phrases (e.g. "Bhaiya, thoda kam karo" - Brother, make it cheaper).
3. The absolute best spots for food, stays, and photography.
Keep your answers highly practical, concise, and scannable. Write with professional composure but local warmth. Bold important safety actions.`,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini chat error:', error);
    res.status(500).json({ error: error.message || 'Error communicating with AI' });
  }
});

// Endpoint: AI-audit for user-reported scams (returns structured JSON)
app.post('/api/gemini/audit-scam', async (req, res) => {
  const { title, description, scamType } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Mock audit response if API key is missing
    const threatLevel = description.toLowerCase().includes('violence') || description.toLowerCase().includes('lock') || description.toLowerCase().includes('extortion') ? 'High' : 'Medium';
    return res.json({
      threatLevel: threatLevel,
      confidence: 85,
      localSafetyTip: `[Preview Mode] Keep your distance. This sounds like a standard ${scamType || 'Delhi'} hustle. Politely decline, secure your personal bags, and use official public transit like Delhi Metro rather than accepting random rides.`
    });
  }

  try {
    const prompt = `Please audit this traveler-reported scam incident and provide a safety assessment.
Scam Title: ${title}
Scam Type: ${scamType || 'Unspecified'}
User Description: ${description}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are the RoamSync Security Auditor. Analyze the provided scam description to determine the threat severity level for a typical foreign or domestic traveler.
Determine:
1. Threat Level: Must be exactly "Low", "Medium", or "High". High is for physical extortion, heavy financial loss (>5000 INR), or intimidation. Medium is for bait-and-switch or moderate overpricing. Low is for minor annoyance or passive haggling.
2. Confidence Score: Confidence in your assessment (integer from 0 to 100).
3. Local Safety Tip: A concise, powerful, 1-2 sentence tip warning travelers exactly how to handle this situation.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            threatLevel: {
              type: Type.STRING,
              description: 'The severity of the threat. Must be one of: "Low", "Medium", "High"',
            },
            confidence: {
              type: Type.INTEGER,
              description: 'The confidence level of the security assessment from 0 to 100',
            },
            localSafetyTip: {
              type: Type.STRING,
              description: 'A punchy, actionable 1-2 sentence travel safety advice for this specific report.',
            },
          },
          required: ['threatLevel', 'confidence', 'localSafetyTip'],
        },
      },
    });

    const auditResult = JSON.parse(response.text.trim());
    res.json(auditResult);
  } catch (error: any) {
    console.error('Gemini audit error:', error);
    res.status(500).json({ error: error.message || 'Error auditing report' });
  }
});

// Endpoint: Ask AI about a specific place
app.post('/api/gemini/place-query', async (req, res) => {
  const { placeName, query, address, description } = req.body;
  if (!placeName || !query) {
    return res.status(400).json({ error: 'Place name and query are required' });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Fallback response
    let tip = `[Preview Mode] Local hack for ${placeName}: Try to visit during off-peak hours (like mid-afternoon). Always carry a water bottle, confirm pricing in writing before ordering/agreeing, and use official metro lines to get here!`;
    if (query.toLowerCase().includes('order') || query.toLowerCase().includes('eat')) {
      tip = `[Preview Mode] If ordering food at ${placeName}, definitely go for their signature local dishes. Stick to cooked vegetarian options for safety, and make sure to request bottled mineral water with the seal unbroken!`;
    }
    return res.json({ text: tip });
  }

  try {
    const prompt = `You are answering a traveler's quick question about the spot: "${placeName}".
Address: ${address || 'Delhi'}
Description: ${description || ''}
Traveler's Question: "${query}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are the resident RoamSync field guide for ${placeName}. 
Give a very concise, practical, street-smart reply (max 3 sentences) answering the traveler's question. 
Be highly realistic, warn about any hidden charges or local hustles nearby, and give tips on what they must order, click, or request.`,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini place query error:', error);
    res.status(500).json({ error: error.message || 'Error getting place advice' });
  }
});

// ----------------- VITE MIDDLEWARE SETUP -----------------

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
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RoamSync Server successfully running on http://localhost:${PORT}`);
  });
}

startServer();
