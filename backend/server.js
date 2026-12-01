require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const { connectDB, mongoose } = require('./config/db');
const {
  AboutInfo,
  Skill,
  Project,
  Certification,
  Achievement,
  Education,
} = require('./models/PortfolioModels');
const authRoutes = require('./routes/authRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const contactRoutes = require('./routes/contactRoutes');
const {
  skillsRouter,
  projectsRouter,
  certificationsRouter,
  achievementsRouter,
  educationRouter,
} = require('./routes/portfolioRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(helmet());
app.use(express.json({ limit: '1mb' }));

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  message: { error: 'Too many login attempts. Please try again later.' },
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { error: 'Too many messages sent. Please try again later.' },
});

// Health check
app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  return res.status(connected ? 200 : 500).json({
    status: connected ? 'ok' : 'error',
    database: connected ? 'connected' : 'disconnected',
  });
});

// Aggregated public portfolio endpoint
app.get('/api/portfolio', async (req, res, next) => {
  try {
    const [about, skills, projects, certifications, achievements, education] = await Promise.all([
      AboutInfo.findOne().sort({ _id: 1 }),
      Skill.find().sort({ display_order: 1, _id: 1 }),
      Project.find().sort({ display_order: 1, _id: 1 }),
      Certification.find().sort({ display_order: 1, _id: 1 }),
      Achievement.find().sort({ display_order: 1, _id: 1 }),
      Education.find().sort({ display_order: 1, _id: 1 }),
    ]);

    return res.json({
      about: about || null,
      skills,
      projects,
      certifications,
      achievements,
      education,
    });
  } catch (err) {
    return next(err);
  }
});

// Resource routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/skills', skillsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/certifications', certificationsRouter);
app.use('/api/achievements', achievementsRouter);
app.use('/api/education', educationRouter);
app.use('/api/contact', contactLimiter, contactRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDB();
  } catch (err) {
    console.warn('Warning: Initial MongoDB connection check failed:', err.message);
  }
  app.listen(PORT, () => {
    console.log(`Portfolio API server running on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = app;
