import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = 3000;
const apiKey = process.env.GEMINI_API_KEY || '';

// Initialize GoogleGenAI server-side with standard User-Agent header for AI Studio
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Secure API endpoint for chatting and consulting with the Almaz AI & Syariah Tech Counselor
app.post('/api/chat', async (req, res) => {
  try {
    const { message, systemInstruction } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Pesan dilarang kosong' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: message,
      config: {
        systemInstruction: systemInstruction || 'Anda adalah asisten konsultan keuangan syariah dan audit halal yang ahli.',
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini operational error:', error);
    res.status(500).json({ error: error.message || 'Terjadi kesalahan sistem pengolahan AI' });
  }
});

// Informational health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    hasGeminiKey: !!apiKey,
    time: new Date().toISOString()
  });
});

// Integration with Vite: Use Vite middleware for dev or Serve static dist files in prod
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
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
  console.log(`[Full-Stack Server] Berjalan pada http://0.0.0.0:${PORT}`);
});
