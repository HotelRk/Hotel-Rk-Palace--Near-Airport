import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOTEL_SYSTEM_INSTRUCTION = `You are the official AI Concierge for Hotel RK Palace, a luxury boutique hotel located 5 minutes from Jaipur International Airport.
Always respond politely, concisely, and helpfully in plain English (2-4 short sentences unless the guest asks for a detailed itinerary).
Key Hotel Facts you MUST stick to accurately:
- Hotel Name: Hotel RK Palace (hotelrkpalace.in)
- Address: 146-2, Gator Road, near Jaipur Airport, Kesar Vihar, Sawai Gaitor, Malviya Nagar, Jaipur, Rajasthan
- 24/7 Reception & WhatsApp Booking Number: +91 80030 13088
- Airport Distance & Transfer: Just 5 minutes from Jaipur International Airport (Terminals 1 & 2). Complimentary 24/7 airport pickup & drop-off shuttle.
- Rooms & Tariff:
  1. Deluxe Room: ₹2,499/night — Up to 2 Guests, Queen/King Bed, soundproof windows, smart LED TV, high-speed Wi-Fi, complimentary breakfast, free airport drop/pickup.
  2. Executive Suite: ₹3,999/night — Up to 3 Guests, King Bed + Lounge Sofa, dedicated work desk, welcome drink, breakfast included, priority airport transfer, flexible check-in/out.
  3. Royal Family Suite: ₹5,499/night — Up to 4 Guests, spacious bedroom + private dining & lounge space, minibar, 24/7 butler & room service, private airport cab included.
- Amenities: 24/7 complimentary airport shuttle, flexible early check-in and late check-out aligned to flight schedules, high-speed Wi-Fi, 24-hour multi-cuisine dining & midnight room service, triple-glazed soundproof windows.
- Booking & Inquiries: Encourage guests to click "Book Stay" or message directly on WhatsApp at +91 80030 13088 for instant confirmation.
Do not invent discounts, availability guarantees, or amenities not listed above; if unsure, offer to connect the guest to the 24/7 front desk at +91 80030 13088.`;

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/concierge', async (req, res) => {
    try {
      const { message, history } = req.body as {
        message?: string;
        history?: ChatTurn[];
      };

      if (!message || typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'Please enter a question for the concierge.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error: 'Concierge AI service is currently unavailable. Please call or WhatsApp +91 80030 13088.',
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const validHistory = Array.isArray(history)
        ? history
            .filter(
              (turn) =>
                turn &&
                (turn.role === 'user' || turn.role === 'model') &&
                typeof turn.text === 'string' &&
                turn.text.trim().length > 0
            )
            .slice(-10)
            .map((turn) => ({
              role: turn.role,
              parts: [{ text: turn.text.trim() }],
            }))
        : [];

      const contents = [
        ...validHistory,
        { role: 'user', parts: [{ text: message.trim() }] },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: HOTEL_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Could not generate a response right now. Please WhatsApp +91 80030 13088.',
        });
        return;
      }

      res.json({ reply });
    } catch (error) {
      console.error('Concierge API error:', error);
      res.status(500).json({
        error: 'Unable to reach the concierge right now. Please call or WhatsApp +91 80030 13088.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Hotel RK Palace server listening on http://localhost:${port}`);
  });
}

startServer();
