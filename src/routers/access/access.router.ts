import AccessController from '#controllers/access/access.controller'
import { validateBody } from '#middlewares/validate'
import { signUpSchema } from '#validations/access.validation'
import express, { type Router } from 'express'

const router: Router = express.Router()

router.post('/shop/signup', validateBody(signUpSchema), AccessController.signUp)

export default router
