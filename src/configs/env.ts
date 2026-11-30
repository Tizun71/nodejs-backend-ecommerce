import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
    NODE_ENV: z
        .enum(['dev', 'test', 'staging', 'prod'])
        .default('dev'),

    PORT: z.coerce.number().default(8080),
})

export const env = envSchema.parse(process.env);