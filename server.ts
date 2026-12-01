import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Initialize Gemini AI
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // AI Trivia Generator Endpoint
  app.post('/api/gemini/trivia', async (req, res) => {
    try {
      const { category = 'general' } = req.body || {};
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate 4 fun trivia questions about ${category} with 4 multiple choice options each, and indicate the correct option index (0-3).`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctIndex: { type: Type.INTEGER },
                explanation: { type: Type.STRING },
              },
            },
          },
        },
      });

      const data = JSON.parse(response.text || '[]');
      res.json({ trivia: data });
    } catch (error: any) {
      console.error('Gemini Trivia Error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate trivia' });
    }
  });

  // AI Earnings Coach / Strategy Endpoint
  app.post('/api/gemini/coach', async (req, res) => {
    try {
      const { userStats } = req.body || {};
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Based on this user's gaming and earnings stats (${JSON.stringify(userStats)}), provide 3 concise, motivating, and actionable tips to help them reach their $50 bank payout threshold faster. Return as JSON array of strings.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
      });

      const tips = JSON.parse(response.text || '[]');
      res.json({ tips });
    } catch (error: any) {
      console.error('Gemini Coach Error:', error);
      res.status(500).json({ error: error.message || 'Failed to generate advice' });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production' || fs.existsSync(path.resolve(__dirname, 'dist'));

  if (!isProduction) {
    try {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch (err) {
      console.error('Vite middleware error in dev:', err);
    }
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
    }
    app.get('*', (req, res) => {
      const indexFile = path.resolve(__dirname, 'dist', 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.send('CoinStream Arcade & Payouts API Server Running');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
