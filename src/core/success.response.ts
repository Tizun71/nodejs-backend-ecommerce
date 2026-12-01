import type { Response } from 'express'
import { ReasonPhrases, StatusCodes } from 'http-status-codes'

class SuccessResponse {
    readonly message: string
    readonly status: number
    readonly reasonStatusCode: string
    readonly metadata: object
    readonly options: object

    constructor(message: string, statusCode: number, reasonStatusCode: string, metadata: object = {}, options: object = {}) {
        this.message = message || reasonStatusCode
        this.status = statusCode
        this.reasonStatusCode = reasonStatusCode
        this.metadata = metadata
        this.options = options
    }

    send(res: Response) {
        return res.status(this.status).json({
            status: 'success',
            code: this.status,
            reasonStatusCode: this.reasonStatusCode,
            message: this.message,
            metadata: this.metadata,
            options: this.options,
        })
    }
}

class OK extends SuccessResponse {
    constructor(message: string = ReasonPhrases.OK, metadata: object = {}, options: object = {}) {
        super(message, StatusCodes.OK, ReasonPhrases.OK, metadata, options)
    }
}

class Created extends SuccessResponse {
    constructor(message: string = ReasonPhrases.CREATED, metadata: object = {}, options: object = {}) {
        super(message, StatusCodes.CREATED, ReasonPhrases.CREATED, metadata, options)
    }
}

export { SuccessResponse, OK, Created }
