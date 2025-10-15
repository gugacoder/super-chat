import cors from 'cors';

export const corsMiddleware = cors({
  origin: ['http://localhost:4000', 'http://localhost:5173', 'http://127.0.0.1:4000', 'http://127.0.0.1:5173', 'https://code.codrstudio.dev:4000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
});
