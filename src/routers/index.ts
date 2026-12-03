import { apiKey, permission } from '#middlewares/checkAuth'
import accessRouter from '#routers/access/access.router'
import express, { type Router } from 'express'

const router: Router = express.Router()

// check api key
router.use(apiKey)

// check permission
router.use(permission('READ'))

router.use('/v1/api/access', accessRouter)

export default router
