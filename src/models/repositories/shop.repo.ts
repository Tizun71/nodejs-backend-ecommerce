import shopModel from '#models/shop.model'
import type { CreateShopData } from '#types/repository/shop.repo.type'

const findShopByEmail = async (email: string) => {
    return await shopModel.findOne({ email }).lean()
}

const findShopByEmailWithPassword = async (email: string) => {
    return await shopModel.findOne({ email }).select('+passwordHash').lean()
}

const createShop = async (data: CreateShopData) => {
    return await shopModel.create({ name: data.name, email: data.email, passwordHash: data.passwordHash, roles: data.roles })
}

export { findShopByEmail, findShopByEmailWithPassword, createShop }
