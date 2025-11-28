# Adding a New OAuth Provider

This guide shows you how to add a new OAuth provider (e.g., Google, GitHub, Twitter) to your authentication system.

## Steps to Add a New Provider

### 1. Install the Passport Strategy

```bash
npm install passport-google-oauth20
npm install --save-dev @types/passport-google-oauth20
```

### 2. Update the AuthProvider Enum

In `src/config/passport.ts`, add your new provider:

```typescript
export enum AuthProvider {
  LOCAL = 'local',
  DISCORD = 'discord',
  GOOGLE = 'google', // Add this
}
```

### 3. Create the User Model

Create `src/models/google-user.model.ts`:

```typescript
import mongoose, { Schema } from 'mongoose';
import type { UserGoogle } from '../types/user.ts';

const GoogleUserSchema = new Schema<UserGoogle>({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  googleId: {
    type: String,
    required: true,
    unique: true,
  },
});

export const GoogleUser = mongoose.model<UserGoogle>(
  'GoogleUser',
  GoogleUserSchema,
);
```

### 4. Update Type Definitions

In `src/types/user.ts`:

```typescript
// Add the new user type
export type UserGoogle = {
  username: string;
  googleId: string;
  email: string;
} & { _id: Types.ObjectId };

// Update the UserStrategy union type
export type UserStrategy = Partial<User & UserDiscord & UserGoogle>;
```

### 5. Create the Strategy

Create `src/strategies/google.strategy.ts`:

```typescript
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { GoogleUser } from '../models/google-user.model.ts';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
const GOOGLE_CALLBACK_URL =
  process.env.GOOGLE_CALLBACK_URL ||
  'http://localhost:3000/api/auth/google/redirect';

export default passport.use(
  'google',
  new GoogleStrategy(
    {
      clientID: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
      callbackURL: GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let findUser = await GoogleUser.findOne({ googleId: profile.id });

        if (!findUser) {
          console.log('Creating new Google user', profile.displayName);
          const newUser = new GoogleUser({
            username: profile.displayName,
            email: profile.emails?.[0]?.value,
            googleId: profile.id,
          });
          findUser = await newUser.save();
        }

        return done(null, findUser as Express.User);
      } catch (error) {
        console.error('Google strategy error:', error);
        return done(error);
      }
    },
  ),
);
```

### 6. Update Passport Configuration

In `src/config/passport.ts`, update the serialization logic:

```typescript
passport.serializeUser((user, done) => {
  let provider: AuthProvider = AuthProvider.LOCAL;
  if (user.discordId) {
    provider = AuthProvider.DISCORD;
  } else if (user.googleId) {
    // Add this
    provider = AuthProvider.GOOGLE;
  }
  // ... rest of code
});

passport.deserializeUser(async (serializedData: SerializedUser, done) => {
  switch (serializedData.provider) {
    case AuthProvider.GOOGLE: // Add this case
      findUser = await GoogleUser.findById(serializedData.id);
      console.log('Deserialize google user', findUser);
      break;
    // ... other cases
  }
});
```

### 7. Import the Strategy

In `src/app.ts`, import the new strategy:

```typescript
import './strategies/local.strategy.ts';
import './strategies/discord.strategy.ts';
import './strategies/google.strategy.ts'; // Add this
```

### 8. Add Routes

In `src/routes/auth.routes.ts`:

```typescript
// Google OAuth
router.get(
  '/api/auth/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
  }),
);

router.get(
  '/api/auth/google/redirect',
  passport.authenticate('google'),
  googleCallback,
);
```

### 9. Add Controller

In `src/controllers/auth.controller.ts`:

```typescript
export const googleCallback = (req: Request, res: Response): void => {
  console.log('Google callback - Session:', req.session);
  console.log('Google callback - User:', req.user);
  res.sendStatus(200);
};
```

### 10. Update Environment Variables

In `.env`:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/redirect
```

And in `.env.example`:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/redirect
```

## Testing

1. Restart your server
2. Navigate to `http://localhost:3000/api/auth/google`
3. Complete the OAuth flow
4. Check that the user is created and authenticated

## Common Providers

- **Google**: `passport-google-oauth20`
- **GitHub**: `passport-github2`
- **Twitter**: `passport-twitter`
- **Facebook**: `passport-facebook`
- **LinkedIn**: `passport-linkedin-oauth2`
