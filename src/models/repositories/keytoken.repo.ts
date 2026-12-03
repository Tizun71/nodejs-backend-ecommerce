import keytokenModel from '#models/keytoken.model'
import type { Types } from 'mongoose'

const createKeyToken = async (userId: Types.ObjectId, publicKey: string) => {
    return await keytokenModel.create({ user: userId, publicKey })
}

const findKeyTokenByUserId = async (userId: Types.ObjectId) => {
    return await keytokenModel.findOne({ user: userId }).lean()
}

export { createKeyToken, findKeyTokenByUserId }
