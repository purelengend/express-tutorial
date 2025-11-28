import type { Request, Response } from 'express';
import { matchedData, validationResult } from 'express-validator';
import { User } from '../models/user.model.ts';
import { hashPassword } from '../utils/password.util.ts';

export const createUser = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    res.status(400).json({ errors: result.array() });
    return;
  }

  const data = matchedData(req);
  data.password = hashPassword(data.password);

  try {
    const newUser = new User(data);
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.sendStatus(400);
  }
};
