import { authentication } from '#auth/authUtils'
import ProductController from '#controllers/product/product.controller'
import express, { type Router } from 'express'

const router: Router = express.Router()

router.use(authentication)

router.post('', ProductController.createProduct)

export default router
