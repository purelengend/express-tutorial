import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import mongoose from 'mongoose';
import MongoStore from 'connect-mongo';
import { setupPassport } from './config/passport.ts';
import router from './routes/index.ts';

// Import strategies
import './strategies/local.strategy.ts';
import './strategies/discord.strategy.ts';

export const createApp = () => {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(cookieParser('secret'));

  // Session configuration - must be called after DB connection
  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'secret',
      saveUninitialized: true,
      resave: false,
      rolling: false,
      cookie: {
        maxAge: 60000 * 60, // 1 hour
      },
      store: MongoStore.create({
        client: mongoose.connection.getClient(),
        dbName: process.env.DB_NAME || 'expressjs-tutorial',
      }),
    }),
  );

  // Passport configuration
  setupPassport();
  app.use(passport.initialize());
  app.use(passport.session());

  // Routes
  app.use(router);

  return app;
};
