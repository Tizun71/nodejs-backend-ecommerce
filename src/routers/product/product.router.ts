import { authentication } from '#auth/authUtils'
import ProductController from '#controllers/product/product.controller'
import express, { type Router } from 'express'

const router: Router = express.Router()

router.get('/search/:keySearch', ProductController.getListSearchProduct)
router.get('', ProductController.findAllProduct)
router.use(authentication)

router.post('', ProductController.createProduct)
router.post('/publish/:id', ProductController.publishProductByShop)

// QUERY //
router.get('/draft/all', ProductController.getAllDraftsForShop)
router.get('/publish/all', ProductController.getAllPublishForShop)

export default router
