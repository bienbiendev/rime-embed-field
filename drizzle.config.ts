
import { defineConfig, type Config } from 'drizzle-kit';

export const config: Config = {
  schema: './src/+rime.generated/schema.server.ts',
  out: './storage/sqlite',
  strict: false,
  dialect: 'sqlite',
  dbCredentials: {
    url: './storage/sqlite/embed-field.sqlite'
  }
};

export default defineConfig(config);
