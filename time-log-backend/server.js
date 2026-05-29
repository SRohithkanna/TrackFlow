import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import timeLogRoutes from './routes/timelog.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// CORS - allow configured frontend or all origins in dev
const allowedOrigin = process.env.FRONTEND_URL;
app.use(cors({
  origin: allowedOrigin ? [allowedOrigin, 'http://localhost:5173'] : '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(express.json());

// Routes
app.use('/api/timelogs', timeLogRoutes);

app.get('/', (req, res) => {
  res.send('TrackFlow API is running!');
});

// MongoDB Connection
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
