import type { KeyStore } from '#types/http/auth.http.types'
import type { TokenPair, TokenPayload } from '#types/service/auth.service.types'
import type { z } from 'zod'
import type { loginSchema, signUpSchema } from '#validations/access.validation'

type SignUpPayload = z.infer<typeof signUpSchema>
type LoginPayload = z.infer<typeof loginSchema>

interface HandleRefreshTokenPayload {
    keyStore: KeyStore
    user: TokenPayload
    refreshToken: string
}

interface LogoutPayload {
    keyStore: KeyStore
}

interface ShopInfo {
    _id: string
    name: string
    email: string
}

interface SignUpResponse {
    shop: ShopInfo
    tokens: TokenPair
}

interface SignInResponse {
    shop: ShopInfo
    tokens: TokenPair
}

interface HandleRefreshTokenResponse {
    user: TokenPayload
    tokens: TokenPair
}

export type { SignUpPayload, LoginPayload, HandleRefreshTokenPayload, LogoutPayload, SignUpResponse, SignInResponse, HandleRefreshTokenResponse }
