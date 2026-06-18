const app = require('./app');
const { connectDatabase } = require('./config/db');
const env = require('./config/env');

async function bootstrap() {
  try {
    await connectDatabase();
    app.listen(env.port, () => {
      console.log(`PropSpace API listening on port ${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start PropSpace API:', error);
    process.exit(1);
  }
}

bootstrap();
