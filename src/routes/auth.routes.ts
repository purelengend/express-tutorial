import { Router } from 'express';
import passport from 'passport';
import {
  loginLocal,
  getAuthStatus,
  logout,
  discordCallback,
} from '../controllers/auth.controller.ts';

const router = Router();

// Local authentication
router.post('/api/auth', passport.authenticate('local'), loginLocal);

// Auth status
router.get('/api/auth/status', getAuthStatus);

// Logout
router.get('/api/auth/logout', logout);

// Discord OAuth
router.get('/api/auth/discord', passport.authenticate('discord'));
router.get(
  '/api/auth/discord/redirect',
  passport.authenticate('discord'),
  discordCallback,
);

export default router;
