import { AuthFailureError, NotFoundError } from '#core/error.response'
import { findKeyTokenByUserId } from '#models/repositories/keytoken.repo'
import type {} from '#types/http/auth.http.types'
import type { TokenPair, TokenPayload } from '#types/service/auth.service.types'
import type { RequestHandler } from 'express'
import JWT from 'jsonwebtoken'
import { Types } from 'mongoose'
import { z } from 'zod'

const HEADER = {
    API_KEY: 'x-api-key',
    CLIENT_ID: 'x-client-id',
    AUTHORIZATION: 'authorization',
    REFRESH_TOKEN: 'refreshtoken',
} as const

const ALGORITHM = 'RS256'

const tokenPayloadSchema = z.object({
    userId: z.string(),
    email: z.string(),
})

const createTokenPair = (payload: TokenPayload, privateKey: string): TokenPair => ({
    accessToken: JWT.sign(payload, privateKey, { algorithm: ALGORITHM, expiresIn: '15 minutes' }),
    refreshToken: JWT.sign(payload, privateKey, { algorithm: ALGORITHM, expiresIn: '7 days' }),
})

const verifyJWT = (token: string, publicKey: string): TokenPayload => {
    try {
        const decoded = JWT.verify(token, publicKey, { algorithms: [ALGORITHM] })
        return tokenPayloadSchema.parse(decoded)
    } catch (error) {
        if (error instanceof JWT.TokenExpiredError) throw new AuthFailureError('Token Expired')
        throw new AuthFailureError('Invalid Token')
    }
}

const authentication: RequestHandler = async (req, _res, next) => {
    // 1 - Check userId
    // 2 - Find keyStore by userId
    // 3 - Get refreshToken if present, otherwise accessToken
    // 4 - Verify token
    // 5 - Check token belongs to user
    // 6 - OK all => return next()

    const userId = req.get(HEADER.CLIENT_ID)
    if (!userId || !Types.ObjectId.isValid(userId)) throw new AuthFailureError('Invalid Request')

    const keyStore = await findKeyTokenByUserId(new Types.ObjectId(userId))
    if (!keyStore) throw new NotFoundError('Not Found KeyStore')

    const accessToken = req.get(HEADER.AUTHORIZATION)
    const refreshToken = req.get(HEADER.REFRESH_TOKEN)
    const token = refreshToken || accessToken
    if (!token) throw new AuthFailureError('Invalid Request')

    const user = verifyJWT(token, keyStore.publicKey)

    if (user.userId !== userId) throw new AuthFailureError('Invalid User')

    req.keyStore = keyStore
    req.user = user
    if (refreshToken) req.refreshToken = refreshToken

    next()
}

export { authentication, createTokenPair, verifyJWT }
