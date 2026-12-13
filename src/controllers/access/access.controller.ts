import { AuthFailureError } from '#core/error.response'
import { CREATED, OK } from '#core/success.response'
import AccessService from '#services/access.service'
import type { RequestHandler } from 'express'

class AccessController {
    signUp: RequestHandler = async (req, res) => {
        new CREATED({
            message: 'Registered OK!',
            metadata: await AccessService.signUp(req.body),
            options: {
                version: 'v1',
            },
        }).send(res)
    }

    signIn: RequestHandler = async (req, res) => {
        new OK({
            metadata: await AccessService.signIn(req.body),
            options: {
                version: 'v1',
            },
        }).send(res)
    }

    signOut: RequestHandler = async (req, res) => {
        new OK({
            metadata: await AccessService.signout(req.body),
            options: {
                version: 'v1',
            },
        }).send(res)
    }

    handleRefreshToken: RequestHandler = async (req, res) => {
        const { keyStore, user, refreshToken } = req
        if (!keyStore || !user || !refreshToken) throw new AuthFailureError('Invalid Request')

        new OK({
            message: 'Get token success!',
            metadata: await AccessService.handleRefreshToken({ keyStore, user, refreshToken }),
            options: {
                version: 'v1',
            },
        }).send(res)
    }
}

export default new AccessController()
