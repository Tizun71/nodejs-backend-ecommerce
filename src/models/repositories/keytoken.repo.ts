import keytokenModel from '#models/keytoken.model'
import type { Types } from 'mongoose'

const createKeyToken = async (userId: Types.ObjectId, publicKey: string, refreshToken: string) => {
    const filter = { user: userId },
        update = {
            publicKey,
            refreshToken,
            refreshTokensUsed: [],
        },
        options = { upsert: true, new: true }
    return await keytokenModel.findOneAndUpdate(filter, update, options).lean()
}

const findKeyTokenByUserId = async (userId: Types.ObjectId) => {
    return await keytokenModel.findOne({ user: userId }).lean()
}

const deleteKeyTokenByUserId = async (userId: Types.ObjectId) => {
    return await keytokenModel.deleteOne({ user: userId })
}

const rotateRefreshToken = async (userId: Types.ObjectId, oldRefreshToken: string, publicKey: string, newRefreshToken: string) => {
    return await keytokenModel
        .findOneAndUpdate(
            { user: userId, refreshToken: oldRefreshToken },
            {
                $set: { publicKey, refreshToken: newRefreshToken },
                $addToSet: { refreshTokensUsed: oldRefreshToken },
            },
            { new: true }
        )
        .lean()
}

export { createKeyToken, findKeyTokenByUserId, deleteKeyTokenByUserId, rotateRefreshToken }
