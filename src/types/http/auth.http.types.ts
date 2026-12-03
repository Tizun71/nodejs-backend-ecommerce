import type { findApiKeyByKey } from '#models/repositories/apikey.repo'
import type { findKeyTokenByUserId } from '#models/repositories/keytoken.repo'
import type { TokenPayload } from '#types/service/auth.service.types'

export type KeyStore = NonNullable<Awaited<ReturnType<typeof findKeyTokenByUserId>>>
export type ApiKey = NonNullable<Awaited<ReturnType<typeof findApiKeyByKey>>>

declare global {
    namespace Express {
        interface Request {
            objKey?: ApiKey
            keyStore?: KeyStore
            user?: TokenPayload
            refreshToken?: string
        }
    }
}
