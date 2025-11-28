# Express.js Authentication API

A Node.js/Express.js API with local and Discord OAuth2 authentication using Passport.js.

## Project Structure

```
src/
├── config/           # Configuration files
│   ├── database.ts   # MongoDB connection
│   └── passport.ts   # Passport serialization/deserialization
├── controllers/      # Route handlers
│   ├── auth.controller.ts
│   └── user.controller.ts
├── middleware/       # Custom middleware
│   └── validation.ts
├── models/          # Mongoose models
│   ├── discord-user.model.ts
│   └── user.model.ts
├── routes/          # Route definitions
│   ├── auth.routes.ts
│   ├── user.routes.ts
│   └── index.ts
├── strategies/      # Passport strategies
│   ├── discord.strategy.ts
│   └── local.strategy.ts
├── types/           # TypeScript types
│   └── index.d.ts
├── utils/           # Utility functions
│   └── password.util.ts
├── app.ts           # Express app setup
└── server.ts        # Server entry point
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

3. Update the `.env` file with your credentials

4. Run the development server:

```bash
npm run dev
```

## API Endpoints

### Authentication

- `POST /api/auth` - Local login
- `GET /api/auth/status` - Check authentication status
- `GET /api/auth/logout` - Logout
- `GET /api/auth/discord` - Discord OAuth login
- `GET /api/auth/discord/redirect` - Discord OAuth callback

### Users

- `POST /api/users` - Create new user

## Technologies

- Express.js
- TypeScript
- MongoDB with Mongoose
- Passport.js (Local & Discord strategies)
- Express Session with MongoDB store
- bcrypt for password hashing
