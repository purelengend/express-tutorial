import type { Request, Response } from 'express';

export const loginLocal = (req: Request, res: Response): void => {
  console.log('Session:', req.session);
  console.log('Session ID:', req.sessionID);
  res.sendStatus(200);
};

export const getAuthStatus = (req: Request, res: Response): void => {
  console.log('Auth Status:', req.user);
  console.log('Session ID:', req.sessionID);

  if (req.user) {
    res.json(req.user);
  } else {
    res.sendStatus(401);
  }
};

export const logout = (req: Request, res: Response): void => {
  if (!req.user) {
    res.sendStatus(401);
    return;
  }

  req.logOut(err => {
    if (err) {
      res.sendStatus(400);
      return;
    }
    res.sendStatus(200);
  });
};

export const discordCallback = (req: Request, res: Response): void => {
  console.log('Discord callback - Session:', req.session);
  console.log('Discord callback - User:', req.user);
  res.sendStatus(200);
};
