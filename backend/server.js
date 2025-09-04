import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';
import { PORT, MONGODB_URI, CLIENT_ORIGIN } from './src/config.js';
import authRoutes from './src/routes/auth.js';
import taskRoutes from './src/routes/tasks.js';

const app = express();
app.use(cors({ 
  origin: [CLIENT_ORIGIN, 'http://localhost:5173', 'http://127.0.0.1:5173'], 
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(morgan('dev'));

// Handle preflight requests
app.options('*', cors());

app.get('/', (req, res) => res.send('Heybobo API running'));
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

async function start() {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => console.log(`API on :${PORT}`));
}

start();
