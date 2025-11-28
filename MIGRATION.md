# Migration Guide

## What Changed

Your project has been reorganized for better maintainability and scalability.

## Key Improvements

1. **Separation of Concerns**: Code is now organized by function (controllers, routes, models, etc.)
2. **Configuration Management**: Database and Passport config moved to dedicated files
3. **Environment Variables**: Sensitive data moved to .env (create from .env.example)
4. **Better Naming**: Files now have descriptive suffixes (.controller, .routes, .model, etc.)
5. **Entry Point Split**: `app.ts` (Express setup) and `server.ts` (server startup) are now separate

## File Mapping

### Old → New

- `src/index.ts` → Split into:
  - `src/app.ts` (Express app)
  - `src/server.ts` (Server startup)
  - `src/config/database.ts` (DB connection)
  - `src/config/passport.ts` (Passport config)
  - `src/routes/auth.routes.ts` (Auth routes)

- `src/mongoose/schemas/user.ts` → `src/models/user.model.ts`
- `src/mongoose/schemas/discord-user.ts` → `src/models/discord-user.model.ts`
- `src/strategies/discord.ts` → `src/strategies/discord.strategy.ts`
- `src/strategies/local.ts` → `src/strategies/local.strategy.ts`
- `src/utils/helper.ts` → `src/utils/password.util.ts`
- `src/utils/validation.ts` → `src/middleware/validation.ts`
- `src/routes/users.ts` → `src/routes/user.routes.ts` + `src/controllers/user.controller.ts`
- `src/types/user.ts` → `src/types/index.d.ts`

## Old Files to Delete

You can safely delete these old files:

- `src/index.ts`
- `src/mongoose/` (entire folder)
- `src/strategies/discord.ts`
- `src/strategies/local.ts`
- `src/utils/helper.ts`
- `src/utils/validation.ts`
- `src/routes/users.ts`
- `src/types/user.ts`

## Next Steps

1. Create `.env` file from `.env.example`
2. Update your credentials in `.env`
3. Test the application: `npm run dev`
4. Delete old files once confirmed working
