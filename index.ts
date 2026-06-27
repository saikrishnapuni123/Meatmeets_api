import app from './src/app';
import { env } from './src/config/env';
import { connectDatabase } from './src/config/database';
connectDatabase().then(() => {
  app.listen(env.PORT, () => console.log(`Server running on port ${env.PORT}`));
});
