import { Router } from 'express';
import { checkSchema } from 'express-validator';
import { createUser } from '../controllers/user.controller.ts';
import { createUserValidation } from '../middleware/validation.ts';

const router = Router();

router.post('/api/users', checkSchema(createUserValidation), createUser);

export default router;
