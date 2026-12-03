import { createTokenPair } from '#auth/authUtils'
import { BadRequestError } from '#core/error.response'
import { createKeyToken } from '#models/repositories/keytoken.repo'
import { createShop, findShopByEmail } from '#models/repositories/shop.repo'
import type { SignUpPayload, SignUpResponse } from '#types/service/access.service.types'
import bcrypt from 'bcrypt'
import crypto from 'node:crypto'

const ROLE_SHOP = {
    SHOP: 'SHOP',
    WRITER: 'WRITER',
    EDITOR: 'EDITOR',
    ADMIN: 'ADMIN',
}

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

        const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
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

        const keyStore = await createKeyToken(newShop._id, publicKey)

        if (!keyStore) throw new BadRequestError('Create KeyStore Failed')

        const userId = newShop._id.toString()
        const tokens = createTokenPair({ userId, email: newShop.email }, privateKey)

        return {
            shop: { _id: userId, name: newShop.name, email: newShop.email },
            tokens,
        }
    }
}

export default AccessService
