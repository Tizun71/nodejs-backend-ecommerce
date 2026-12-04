import { z } from 'zod'

export const signUpSchema = z.object({
    name: z.string().trim().min(1).max(150),
    email: z.string().trim().toLowerCase().pipe(z.email()),
    password: z.string().min(8).max(72),
})

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email()),
    password: z.string().min(8).max(72),
})
