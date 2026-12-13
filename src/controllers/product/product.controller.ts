import { CREATED } from '#core/success.response'
import ProductFactory from '#services/product.service'
import type { RequestHandler } from 'express'

class ProductController {
    createProduct: RequestHandler = async (req, res) => {
        new CREATED({
            message: 'Registered OK!',
            metadata: await ProductFactory.createProduct(req.body.product_type, {
                ...req.body,
                product_shop: req.user?.userId,
            }),
            options: {
                version: 'v1',
            },
        }).send(res)
    }
}

export default new ProductController()
