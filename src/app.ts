import { NotFoundError } from '#core/error.response'
import '#dbs/init.mongodb'
import { checkOverload } from '#helpers/connect.db'
import router from '#routers/index'
import compression from 'compression'
import express, { type ErrorRequestHandler, type Express } from 'express'
import helmet from 'helmet'
import { StatusCodes } from 'http-status-codes'
import morgan from 'morgan'

const app: Express = express()

// init middlewares
app.use(morgan('dev'))
// morgan('combined')
app.use(helmet())
app.use(compression())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// check db overload
checkOverload()

// init routes
app.use('/', router)

// handling error
app.use(() => {
    throw new NotFoundError()
})

const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
    if (res.headersSent) return next(error)

    const statusCode: number = error?.status ?? StatusCodes.INTERNAL_SERVER_ERROR
    const isServerError = statusCode >= 500
    if (isServerError) console.error(error)

    res.status(statusCode).json({
        status: 'error',
        code: statusCode,
        message: isServerError ? 'Internal Server Error' : error.message,
    })
}

app.use(errorHandler)

export default app
