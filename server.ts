import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';

dotenv.config({ path: '.env.local' });
dotenv.config();

export interface ProductItem {
  id: string;
  name: string;
  category: 'Frutas' | 'Vegetales' | 'Granos' | 'Víveres';
  origin: string;
  producer: string;
  price: number;
  unit: string;
  available: boolean;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const CATALOG: ProductItem[] = [
  {
    id: 'platano-barahonero',
    name: 'Plátano barahonero',
    category: 'Víveres',
    origin: 'Barahona',
    producer: 'Finca Los Robles',
    price: 22,
    unit: 'unidad',
    available: true,
  },
  {
    id: 'ajies-morrones',
    name: 'Ajíes morrones dulces',
    category: 'Vegetales',
    origin: 'Constanza',
    producer: 'Finca Valle Verde',
    price: 65,
    unit: 'libra',
    available: true,
  },
  {
    id: 'aguacate-criollo',
    name: 'Aguacate criollo',
    category: 'Frutas',
    origin: 'San Cristóbal',
    producer: 'Huerta El Palmar',
    price: 45,
    unit: 'libra',
    available: true,
  },
  {
    id: 'mango-banilejo',
    name: 'Mango banilejo',
    category: 'Frutas',
    origin: 'Baní',
    producer: 'Asociación Peravia',
    price: 35,
    unit: 'libra',
    available: true,
  },
  {
    id: 'chinola-fresca',
    name: 'Chinola fresca',
    category: 'Frutas',
    origin: 'Monte Plata',
    producer: 'Finca La Esperanza',
    price: 55,
    unit: 'libra',
    available: true,
  },
  {
    id: 'tomate-ensalada',
    name: 'Tomate ensalada',
    category: 'Vegetales',
    origin: 'Constanza',
    producer: 'Productora Ana',
    price: 48,
    unit: 'libra',
    available: true,
  },
  {
    id: 'aji-cubanela',
    name: 'Ají cubanela',
    category: 'Vegetales',
    origin: 'La Vega',
    producer: 'Cultivos Cibao',
    price: 42,
    unit: 'libra',
    available: true,
  },
  {
    id: 'habichuela-roja',
    name: 'Habichuela roja',
    category: 'Granos',
    origin: 'San Juan',
    producer: 'Cooperativa Del Valle',
    price: 75,
    unit: 'libra',
    available: true,
  },
  {
    id: 'guandules-verdes',
    name: 'Guandules verdes',
    category: 'Granos',
    origin: 'Azua',
    producer: 'Finca Las Charcas',
    price: 90,
    unit: 'libra',
    available: true,
  },
  {
    id: 'yuca-mocana',
    name: 'Yuca mocana',
    category: 'Víveres',
    origin: 'Moca',
    producer: 'Productores Espaillat',
    price: 30,
    unit: 'libra',
    available: true,
  },
  {
    id: 'lechosa-madura',
    name: 'Lechosa madura',
    category: 'Frutas',
    origin: 'Higüey',
    producer: 'Finca El Llano',
    price: 60,
    unit: 'unidad',
    available: true,
  },
];

const contactSubmissions: ContactSubmission[] = [];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactPayload(body: unknown) {
  const payload = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  const errors: Record<string, string> = {};
  if (!name || name.length < 2) {
    errors.name = 'Por favor, ingresa tu nombre completo.';
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }
  if (!subject || subject.length < 3) {
    errors.subject = 'Indica el asunto de tu consulta.';
  }
  if (!message || message.length < 10) {
    errors.message = 'Escribe un mensaje de al menos 10 caracteres.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, subject, message },
  };
}

function getConfiguredGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

export async function createApp({ serveFrontend = true }: { serveFrontend?: boolean } = {}) {
  const app = express();
  const rootDir = import.meta.dirname;
  const isProduction =
    process.env.NODE_ENV === 'production' || !import.meta.filename.endsWith('.ts');

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'mano-a-mano',
      environment: isProduction ? 'production' : 'development',
      nodeVersion: process.version,
      uptimeSeconds: Math.floor(process.uptime()),
    });
  });

  app.get('/api/products', (req: Request, res: Response) => {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const query = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

    const items = CATALOG.filter((item) => {
      if (category && item.category.toLowerCase() !== category.toLowerCase()) {
        return false;
      }
      if (
        query &&
        !item.name.toLowerCase().includes(query) &&
        !item.origin.toLowerCase().includes(query) &&
        !item.producer.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    res.json({ ok: true, count: items.length, items });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const validation = validateContactPayload(req.body);
    if (!validation.isValid) {
      res.status(400).json({ ok: false, errors: validation.errors });
      return;
    }

    const entry: ContactSubmission = {
      id: `MSG-${Date.now().toString(36).toUpperCase()}`,
      ...validation.data,
      createdAt: new Date().toISOString(),
    };

    contactSubmissions.unshift(entry);
    if (contactSubmissions.length > 100) {
      contactSubmissions.pop();
    }

    res.status(201).json({
      ok: true,
      id: entry.id,
      createdAt: entry.createdAt,
      message: 'Mensaje recibido correctamente.',
    });
  });

  app.post('/api/assistant', async (req: Request, res: Response) => {
    const prompt =
      typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';

    if (!prompt) {
      res.status(400).json({ ok: false, error: 'El campo prompt es obligatorio.' });
      return;
    }

    const ai = getConfiguredGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'GEMINI_API_KEY no está configurada en el servidor.',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Eres el asistente informativo de De Mano en Mano, una plataforma agrícola de República Dominicana que conecta productores locales con compradores sin intermediarios. Responde en español de forma clara y breve.\n\nConsulta: ${prompt}`,
      });
      res.json({ ok: true, reply: response.text ?? '' });
    } catch (error) {
      console.error('Error al consultar Gemini API:', error);
      res.status(502).json({
        ok: false,
        error: 'No se pudo obtener respuesta del asistente en este momento.',
      });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'Ruta de API no encontrada.' });
  });

  if (serveFrontend) {
    if (isProduction) {
      const distDir = path.resolve(rootDir, 'dist');
      const indexHtml = path.join(distDir, 'index.html');

      if (fs.existsSync(distDir)) {
        app.use(express.static(distDir));
      }

      app.get('*', (_req: Request, res: Response) => {
        if (fs.existsSync(indexHtml)) {
          res.sendFile(indexHtml);
          return;
        }
        res.status(500).send('Aplicación no compilada. Ejecuta npm run build.');
      });
    } else {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    }
  }

  return app;
}

async function startServer() {
  const port = Number(process.env.PORT) || 5173;
  const app = await createApp();

  app.listen(port, '0.0.0.0', () => {
    console.log(`De Mano en Mano (Node.js ${process.version}) escuchando en http://localhost:${port}`);
  });
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);

if (isDirectExecution) {
  startServer().catch((err) => {
    console.error('Error al iniciar el servidor Node.js:', err);
    process.exit(1);
  });
}
