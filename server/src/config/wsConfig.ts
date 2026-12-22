import { ENV } from "./env.config";

export const wsConfig = {
  cors: {
    origin: ENV.CORS_ORIGIN,
    credentials: true,
  },
};