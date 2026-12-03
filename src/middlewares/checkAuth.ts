import { AuthFailureError, ForbiddenError } from '#core/error.response'
import { findApiKeyByKey } from '#models/repositories/apikey.repo'
import type {} from '#types/http/auth.http.types'
import type { RequestHandler } from 'express'

const HEADER = {
    API_KEY: 'x-api-key',
} as const

const apiKey: RequestHandler = async (req, _res, next) => {
    const key = req.get(HEADER.API_KEY)
    if (!key) throw new ForbiddenError('API Key is missing')

    const objKey = await findApiKeyByKey(key)
    if (!objKey) throw new AuthFailureError('Invalid API Key')

    req.objKey = objKey
    next()
}

const permission = (required: string): RequestHandler => {
    return (req, _res, next) => {
        if (!req.objKey?.permissions?.includes(required)) throw new ForbiddenError('No permission')

        next()
    }
}

export { apiKey, permission }
