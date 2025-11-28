import 'dotenv/config';
import { createApp } from './app.ts';
import { connectDatabase } from './config/database.ts';

const PORT = process.env.PORT || 3000;

// Connect to database first, then create app and start server
connectDatabase().then(() => {
  const app = createApp();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
