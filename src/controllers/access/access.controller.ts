import { CREATED } from '#core/success.response'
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
}

export default new AccessController()
