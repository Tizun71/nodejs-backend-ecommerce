import { BadRequestError } from '#core/error.response'
import type { RequestHandler } from 'express'
import { z } from 'zod'

const validateBody = (schema: z.ZodType): RequestHandler => {
    return (req, _res, next) => {
        const result = schema.safeParse(req.body)
        if (!result.success) throw new BadRequestError(z.prettifyError(result.error))

        req.body = result.data
        next()
    }
}

export { validateBody }
