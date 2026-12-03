import type { Response } from 'express'
import { ReasonPhrases, StatusCodes } from 'http-status-codes'

type SuccessResponseParams = {
    message?: string
    metadata?: object | null
    options?: object
}

class SuccessResponse {
    readonly message: string
    readonly status: number
    readonly reasonStatusCode: string
    readonly metadata: object | null
    readonly options: object

    constructor(message: string, statusCode: number, reasonStatusCode: string, metadata: object | null = {}, options: object = {}) {
        this.message = message || reasonStatusCode
        this.status = statusCode
        this.reasonStatusCode = reasonStatusCode
        this.metadata = metadata
        this.options = options
    }

    send(res: Response) {
        return res.status(this.status).json(this)
    }
}

class OK extends SuccessResponse {
    constructor({ message = ReasonPhrases.OK, metadata = {}, options = {} }: SuccessResponseParams = {}) {
        super(message, StatusCodes.OK, ReasonPhrases.OK, metadata, options)
    }
}

class CREATED extends SuccessResponse {
    constructor({ message = ReasonPhrases.CREATED, metadata = {}, options = {} }: SuccessResponseParams = {}) {
        super(message, StatusCodes.CREATED, ReasonPhrases.CREATED, metadata, options)
    }
}

export { SuccessResponse, OK, CREATED }
