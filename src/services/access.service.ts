import { createTokenPair } from '#auth/authUtils'
import { AuthFailureError, BadRequestError, ForbiddenError } from '#core/error.response'
import { createKeyToken, deleteKeyTokenByUserId, rotateRefreshToken } from '#models/repositories/keytoken.repo'
import { createShop, findShopByEmail, findShopByEmailWithPassword } from '#models/repositories/shop.repo'
import type { HandleRefreshTokenPayload, HandleRefreshTokenResponse, LoginPayload, LogoutPayload, SignInResponse, SignUpPayload, SignUpResponse } from '#types/service/access.service.types'
import bcrypt from 'bcrypt'
import crypto from 'node:crypto'

const ROLE_SHOP = {
    SHOP: 'SHOP',
    WRITER: 'WRITER',
    EDITOR: 'EDITOR',
    ADMIN: 'ADMIN',
}

const generateRsaKeyPair = () =>
    crypto.generateKeyPairSync('rsa', {
        modulusLength: 4096,
        publicKeyEncoding: {
            type: 'pkcs1', // pkcs8
            format: 'pem',
        },
        privateKeyEncoding: {
            type: 'pkcs1',
            format: 'pem',
        },
    })

class AccessService {
    static signUp = async (payload: SignUpPayload): Promise<SignUpResponse> => {
        // 1 - Check shop exists
        // 2 - Create new shop
        // 3 - Create at & rt

        const holderShop = await findShopByEmail(payload.email)

        if (holderShop) {
            throw new BadRequestError('Shop already exists with this email')
        }

        const passwordHash = await bcrypt.hash(payload.password, 10)
        const newShop = await createShop({ name: payload.name, email: payload.email, passwordHash, roles: [ROLE_SHOP.SHOP] })

        if (!newShop) throw new BadRequestError('Create Shop Failed')

        const { privateKey, publicKey } = generateRsaKeyPair()

        const userId = newShop._id.toString()
        const tokens = createTokenPair({ userId, email: newShop.email }, privateKey)

        const keyStore = await createKeyToken(newShop._id, publicKey, tokens.refreshToken)

        if (!keyStore) throw new BadRequestError('Create KeyStore Failed')

        return {
            shop: { _id: userId, name: newShop.name, email: newShop.email },
            tokens,
        }
    }

    static signIn = async (payload: LoginPayload): Promise<SignInResponse> => {
        // 1 - check email in dbs
        // 2 - match password
        // 3 - create AT & RT and save
        // 4 - generate tokens
        // 5 - get data return login

        const foundShop = await findShopByEmailWithPassword(payload.email)
        if (!foundShop) throw new BadRequestError('Shop is not registered')

        const match = await bcrypt.compare(payload.password, foundShop.passwordHash)
        if (!match) throw new AuthFailureError('Authentication error')

        const { privateKey, publicKey } = generateRsaKeyPair()

        const userId = foundShop._id.toString()

        const tokens = createTokenPair({ userId, email: foundShop.email }, privateKey)

        const keyStore = await createKeyToken(foundShop._id, publicKey, tokens.refreshToken)
        if (!keyStore) throw new BadRequestError('Create KeyStore Failed')

        return {
            shop: { _id: userId, name: foundShop.name, email: foundShop.email },
            tokens,
        }
    }

    static handleRefreshToken = async ({ keyStore, user, refreshToken }: HandleRefreshTokenPayload): Promise<HandleRefreshTokenResponse> => {
        // 1 - refresh token already used => possible theft, revoke keyStore
        // 2 - match refresh token
        // 3 - check shop exists
        // 4 - create new key pair + at & rt, rotate refresh token

        const { userId, email } = user

        if (keyStore.refreshTokensUsed.includes(refreshToken)) {
            await deleteKeyTokenByUserId(keyStore.user)
            throw new ForbiddenError('Something went wrong with refresh token, please re-login')
        }

        if (keyStore.refreshToken !== refreshToken) throw new AuthFailureError('Shop not registered')

        const foundShop = await findShopByEmail(email)
        if (!foundShop) throw new AuthFailureError('Shop not registered with this email')

        // Private key is not stored, so rotate the key pair on each refresh
        const { privateKey, publicKey } = generateRsaKeyPair()
        const tokens = createTokenPair({ userId, email }, privateKey)

        const updated = await rotateRefreshToken(keyStore.user, refreshToken, publicKey, tokens.refreshToken)
        if (!updated) throw new AuthFailureError('Refresh token already rotated, please re-login')

        return { user, tokens }
    }

    static signout = async ({ keyStore }: LogoutPayload) => {
        // 1 - remove key
        const delKey = await deleteKeyTokenByUserId(keyStore.user)
        return delKey
    }
}

export default AccessService
