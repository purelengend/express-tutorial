import mongoose, { Schema } from 'mongoose';
import type { User as UserType } from '../../types/user.ts';

const UserSchema = new Schema<UserType>({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  displayName: {
    type: String,
  },
  password: {
    type: String,
    required: true,
  },
});

export const User = mongoose.model<UserType>('User', UserSchema);
