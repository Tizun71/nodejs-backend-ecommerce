import type { TokenPair } from '#types/service/auth.service.types'
import type { z } from 'zod'
import type { signUpSchema } from '#validations/access.validation'

type SignUpPayload = z.infer<typeof signUpSchema>

interface SignUpResponse {
    shop: {
        _id: string
        name: string
        email: string
    }
    tokens: TokenPair
}

export type { SignUpPayload, SignUpResponse }
