import './database/driver-db.js';
import express from 'express';
import cors from 'cors';

import usersRouter from './routes/users.js';
import ridesRouter from './routes/rides.js';
import adminRouter from './routes/admin.js';
import driversRouter from './routes/drivers.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    success: true,
    service: 'Boma Ride API',
    status: 'online',
    version: '1.0.0',
  });
});

app.get('/', (_req, res) => {
  res.json({
    message: 'Bienvenue sur Boma Ride API',
  });
});

app.use('/api/users', usersRouter);
app.use('/api/rides', ridesRouter);
app.use('/api/admin', adminRouter);
app.use('/api/drivers', driversRouter);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Boma Ride API démarrée sur le port ${PORT}`);
});
