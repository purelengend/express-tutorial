import type { Schema } from 'express-validator';
import type { DefaultSchemaKeys } from 'express-validator/lib/middlewares/schema.js';

export const createUserValidation: Schema<DefaultSchemaKeys> = {
  username: {
    isLength: {
      options: {
        min: 5,
        max: 32,
      },
      errorMessage:
        'Username must be at least 5 characters with a max of 32 characters',
    },
    notEmpty: {
      errorMessage: 'Username cannot be empty',
    },
    isString: {
      errorMessage: 'Username must be a string',
    },
  },
  displayName: {
    notEmpty: true,
  },
  password: {
    notEmpty: {
      errorMessage: 'Password cannot be empty',
    },
  },
};
