import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Basic health and metadata check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'Rawaan Experience API',
    city: 'Peshawar, Pakistan',
    timestamp: new Date().toISOString(),
    stage: 'Stage 1 Foundation'
  });
});

// Stubs for Stage 2 features
app.get('/api/experiences', (_req: Request, res: Response) => {
  res.json({
    message: 'Peshawar Experiences dataset endpoint ready for Stage 2 integration',
    count: 0,
    data: []
  });
});

app.listen(port, () => {
  console.log(`[Rawaan Server] running on http://localhost:${port}`);
});
