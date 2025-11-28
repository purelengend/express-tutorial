import { Router, type Request, type Response } from 'express';
import { User } from '../mongoose/schemas/user.ts';
import { checkSchema, matchedData, validationResult } from 'express-validator';
import { createUserSchema } from '../utils/validation.ts';
import { hashPassword } from '../utils/helper.ts';
const router = Router();

router.post(
  '/api/users',
  checkSchema(createUserSchema),
  async (req: Request, res: Response) => {
    const result = validationResult(req);

    if (!result.isEmpty()) return res.send(result.array());

    const data = matchedData(req);

    console.log('Before:', data);
    data.password = hashPassword(data.password);
    console.log('After:', data);

    const newUser = new User(data);
    try {
      const savedUser = await newUser.save();
      return res.status(201).send(savedUser);
    } catch (error) {
      console.log(error);
      return res.sendStatus(400);
    }
  },
);

export default router;
