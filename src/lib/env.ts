import { z } from 'zod';

const emptyToUndefined = (value: unknown): unknown =>
  typeof value === 'string' && value.trim() === '' ? undefined : value;

export const envSchema = z.object({
  PUBLIC_SANITY_PROJECT_ID: z
    .string({ error: 'PUBLIC_SANITY_PROJECT_ID is required' })
    .trim()
    .min(1, 'PUBLIC_SANITY_PROJECT_ID cannot be empty'),
  PUBLIC_SANITY_DATASET: z.preprocess(
    emptyToUndefined,
    z.string().trim().min(1).default('production'),
  ),
  PUBLIC_GA_MEASUREMENT_ID: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .regex(
        /^G-[A-Z0-9]+$/,
        'PUBLIC_GA_MEASUREMENT_ID must follow the format G-XXXXXXXXXX',
      )
      .optional(),
  ),
});

export type Env = z.infer<typeof envSchema>;

const getDefaultRawEnv = (): Record<string, unknown> => {
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env;
  }
  if (typeof process !== 'undefined' && process.env) {
    return process.env;
  }
  return {};
};

export function parseEnv(
  rawEnv: Record<string, unknown> = getDefaultRawEnv(),
): Env {
  const result = envSchema.safeParse({
    PUBLIC_SANITY_PROJECT_ID: rawEnv.PUBLIC_SANITY_PROJECT_ID,
    PUBLIC_SANITY_DATASET: rawEnv.PUBLIC_SANITY_DATASET,
    PUBLIC_GA_MEASUREMENT_ID: rawEnv.PUBLIC_GA_MEASUREMENT_ID,
  });

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `- ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid environment configuration:\n${details}`);
  }

  return result.data;
}

export const env = parseEnv();
