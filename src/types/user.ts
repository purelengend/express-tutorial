import type { Types } from 'mongoose';

// Local authentication user
export type User = {
  id: string;
  username: string;
  displayName: string;
  password: string;
} & { _id: Types.ObjectId };

// OAuth provider users
export type UserDiscord = {
  username: string;
  discordId: string;
} & { _id: Types.ObjectId };

// Add more OAuth provider types here
// export type UserGoogle = {
//   username: string;
//   googleId: string;
//   email: string;
// } & { _id: Types.ObjectId };

// Union type for all authentication strategies
export type UserStrategy = Partial<User & UserDiscord>;
// When adding more providers, extend like this:
// export type UserStrategy = Partial<User & UserDiscord & UserGoogle>;

declare global {
  namespace Express {
    interface User extends UserStrategy {}
  }
}

declare module 'express-session' {
  interface SessionData {
    user?: User;
  }
}
