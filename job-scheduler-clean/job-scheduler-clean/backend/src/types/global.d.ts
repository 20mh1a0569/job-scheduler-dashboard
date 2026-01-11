/// <reference types="node" />

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production' | 'test';
      PORT?: string;
      DATABASE_URL: string;
      WEBHOOK_BASE_URL?: string;
      WEBHOOK_ID?: string;
      JWT_SECRET?: string;
      API_RATE_LIMIT?: string;
      LOG_LEVEL?: string;
    }
  }
}

export {};