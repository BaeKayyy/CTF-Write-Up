require('dotenv').config();

const path = require('path');
const express = require('express');
const session = require('express-session');

const { connectDB } = require('./config/db');
const seedDatabase = require('./data/seed');
const sanitizeBody = require('./middleware/sanitizeBody');
const authRoutes = require('./routes/auth');
const characterRoutes = require('./routes/characters');
const archiveRoutes = require('./routes/archive');

const PORT = process.env.PORT || 1805;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'narutosign';

function main() {
  const app = express();
  app.disable('x-powered-by');

  app.use(express.json());
  app.use(sanitizeBody);
  app.use(
    session({
      name: 'connect.sid',
      secret: process.env.SESSION_SECRET || 'leaf-village-development-secret',
      resave: false,
      saveUninitialized: false,
      cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 }
    })
  );

  app.get('/healthz', (req, res) => res.json({ status: 'ok' }));

  app.use('/api/auth', authRoutes);
  app.use('/api/characters', characterRoutes);
  app.use('/api/archive', archiveRoutes);

  app.use(express.static(path.join(__dirname, '../../frontend')));

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(503).json({ message: 'Service is starting up, try again shortly.' });
  });

  app.listen(PORT, () => {
    console.log(`Naruto Sign listening on port ${PORT}`);
  });

  connectDB(MONGO_URL, DB_NAME, (attempt, err) => {
    console.error(`MongoDB connection attempt ${attempt} failed: ${err.message}`);
  })
    .then((db) => {
      console.log('Connected to MongoDB');
      return seedDatabase(db);
    })
    .then(() => console.log('Database seed check complete'))
    .catch((err) => console.error('Database setup failed:', err));
}

main();
