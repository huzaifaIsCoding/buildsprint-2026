import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { detectAuthStatus } from './agent/gemini';
import { experiencesRouter } from './routes/experiences';
import { planRouter } from './routes/plan';
import { replanRouter } from './routes/replan';
import { transitRouter } from './routes/transit';
import { verificationRouter } from './routes/verification';
import { weatherRouter } from './routes/weather';
import { placesRouter } from './routes/places';
import { PESHAWAR_EXPERIENCES } from './data/experiences';

dotenv.config();

const app = express();
const port = process.env.PORT || (process.env.NODE_ENV === 'production' ? 8080 : 3001);

app.use(cors());
app.use(express.json());

// Health & Intelligence Layer Status
app.get('/api/health', (_req: Request, res: Response) => {
  const auth = detectAuthStatus();

  res.json({
    status: 'ok',
    service: 'Rawaan Experience & Planning API',
    city: 'Peshawar, Pakistan',
    timestamp: new Date().toISOString(),
    stage: 'Stage 2 — Core Functionality & AI Integration',
    dataset: {
      experiencesCount: PESHAWAR_EXPERIENCES.length,
      authenticity: 'Authentic Peshawar cultural context; simulated operational parameters'
    },
    aiIntelligence: {
      engine: auth.engine,
      model: auth.model,
      liveIntegration: auth.liveIntegration,
      credentialsDetected: auth.credentialsDetected,
      statusMessage: auth.statusMessage
    }
  });
});

// Mounted Routes
app.use('/api/experiences', experiencesRouter);
app.use('/api/plan', planRouter);
app.use('/api/replan', replanRouter);
app.use('/api/transit', transitRouter);
app.use('/api/weather', weatherRouter);
app.use('/api/places', placesRouter);
app.use('/api/test', verificationRouter);

// Production Static Client Serving & SPA Fallback
const candidateStaticPaths = [
  path.resolve(__dirname, '../../client/dist'),
  path.resolve(__dirname, '../client/dist'),
  path.resolve(process.cwd(), 'client/dist'),
  path.resolve(process.cwd(), '../client/dist')
];
const clientDistPath = candidateStaticPaths.find((p) => fs.existsSync(p));
if (clientDistPath) {
  app.use(express.static(clientDistPath));
  app.get('*', (req: Request, res: Response, next) => {
    if (req.path.startsWith('/api/')) {
      return next();
    }
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
  console.log(`[Rawaan Server] Serving static client from: ${clientDistPath}`);
}

app.listen(port, () => {
  console.log(`[Rawaan Server] running on http://localhost:${port}`);
  console.log(`[Rawaan Intelligence] ${detectAuthStatus().statusMessage}`);
});
