import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_NETWORK: z
    .enum(['mainnet', 'testnet'])
    .default('mainnet'),
  NEXT_PUBLIC_STACKS_API_URL: z
    .string()
    .url()
    .default('https://api.mainnet.hiro.so'),
  ANTHROPIC_API_KEY: z.string().optional(),
  NEXT_PUBLIC_APP_URL: z
    .string()
    .url()
    .default('http://localhost:3000'),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(): Env {
  try {
    return envSchema.parse({
      NEXT_PUBLIC_NETWORK: process.env.NEXT_PUBLIC_NETWORK,
      NEXT_PUBLIC_STACKS_API_URL: process.env.NEXT_PUBLIC_STACKS_API_URL,
      ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.errors
        .map((e) => e.path.join('.'))
        .join(', ');
      throw new Error(
        `Invalid environment variables: ${missingVars}`
      );
    }
    throw error;
  }
}

export const env = validateEnv();
