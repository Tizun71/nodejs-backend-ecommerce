import { authentication } from '#auth/authUtils'
import AccessController from '#controllers/access/access.controller'
import { validateBody } from '#middlewares/validate'
import { loginSchema, signUpSchema } from '#validations/access.validation'
import express, { type Router } from 'express'

const router: Router = express.Router()

router.post('/shop/signup', validateBody(signUpSchema), AccessController.signUp)
router.post('/shop/signin', validateBody(loginSchema), AccessController.signIn)

router.use(authentication)

router.post('/shop/handleRefreshToken', AccessController.handleRefreshToken)
router.post('/shop/signout', AccessController.signOut)

export default router
