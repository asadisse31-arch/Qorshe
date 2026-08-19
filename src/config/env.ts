import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT ?? 5000),
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
  jwtSecret: process.env.JWT_SECRET ?? '',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? '',
  accessTokenTtl: process.env.ACCESS_TOKEN_TTL ?? '15m',
  refreshTokenTtl: process.env.REFRESH_TOKEN_TTL ?? '7d',
  passwordResetTtlMinutes: Number(process.env.PASSWORD_RESET_TTL_MINUTES ?? 30),
  aiProvider: process.env.AI_PROVIDER ?? 'openrouter',
  aiApiKey: process.env.OPENROUTER_API_KEY ?? process.env.AI_API_KEY ?? '',
  aiModel: process.env.OPENROUTER_MODEL ?? process.env.AI_MODEL ?? '',
  aiFallbackModel: process.env.OPENROUTER_FALLBACK_MODEL ?? '',
  aiBaseUrl:
    process.env.OPENROUTER_BASE_URL ??
    process.env.AI_BASE_URL ??
    'https://openrouter.ai/api/v1',
};

export type AppEnv = typeof env;

export function isAiConfigured() {
  return Boolean(env.aiApiKey && (env.aiModel || env.aiFallbackModel));
}

export function aiModels() {
  return [env.aiModel, env.aiFallbackModel].filter(
    (model, index, models): model is string => Boolean(model) && models.indexOf(model) === index,
  );
}

export function assertAiConfigured() {
  if (!isAiConfigured()) {
    throw new Error('AI_NOT_CONFIGURED');
  }
}

export default env;
