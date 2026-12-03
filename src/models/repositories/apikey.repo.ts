import apiKeyModel from '#models/apikey.model'

const findApiKeyByKey = async (key: string) => {
    return await apiKeyModel.findOne({ key, status: true }).lean()
}

export { findApiKeyByKey }
