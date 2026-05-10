require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const academicsRoutes = require('./routes/academics');
const projectsRoutes = require('./routes/projects');
const achievementsRoutes = require('./routes/achievements');

const app = express();

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});
const configuredClient = process.env.CLIENT_URL;
const allowedOrigins = [
  configuredClient,
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:3001',
  'http://127.0.0.1:3001',
].filter(Boolean);
console.log('CORS allowed origins:', allowedOrigins);
app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps, curl, Postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1) {
        return callback(null, true);
      }
      console.warn('Blocked CORS request from origin:', origin);
      return callback(new Error('Not allowed by CORS'));
    },
    optionsSuccessStatus: 200,
  })
);

// Routes
app.use('/api/academics', academicsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/achievements', achievementsRoutes);

// MongoDB Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  try {
    if (!MONGO_URI) throw new Error('MONGO_URI not set in environment');
    mongoose.set('strictQuery', false);
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB at', MONGO_URI);
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();