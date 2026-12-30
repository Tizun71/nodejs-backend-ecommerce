import { CREATED, OK } from '#core/success.response'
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

    publishProductByShop: RequestHandler<{ id: string }> = async (req, res) => {
        new OK({
            message: 'Publish Product success',
            metadata: await ProductFactory.publishProductByShop({
                product_id: req.params.id,
                product_shop: req.user!.userId,
            }),
        }).send(res)
    }

    unpublishProductByShop: RequestHandler<{ id: string }> = async (req, res) => {
        new OK({
            message: 'Publish Product success',
            metadata: await ProductFactory.unpublishProductByShop({
                product_id: req.params.id,
                product_shop: req.user!.userId,
            }),
        }).send(res)
    }

    /**
     * @desc Get all Drafts for shop
     * @param {Number} limit
     * @param {Number} skip
     * @return { JSON }
     */
    getAllDraftsForShop: RequestHandler = async (req, res) => {
        new OK({
            message: 'Get list Draft success',
            metadata: await ProductFactory.findAllDraftsForShop({
                product_shop: req.user!.userId,
            }),
        }).send(res)
    }

    getAllPublishForShop: RequestHandler = async (req, res) => {
        new OK({
            message: 'Get list Publish success',
            metadata: await ProductFactory.findAllPublishForShop({
                product_shop: req.user!.userId,
            }),
        }).send(res)
    }

    getListSearchProduct: RequestHandler<{ keySearch: string }> = async (req, res) => {
        new OK({
            message: 'Search products success',
            metadata: await ProductFactory.searchProducts({ keySearch: req.params.keySearch }),
        }).send(res)
    }

    findAllProduct: RequestHandler = async (req, res) => {
        new OK({
            message: 'Get List findAllProducts success',
            metadata: await ProductFactory.findAllProducts(req.query),
        }).send(res)
    }

    findProduct: RequestHandler<{ product_id: string }> = async (req, res) => {
        new OK({
            message: 'Get findProduct success',
            metadata: await ProductFactory.findProduct({
                product_id: req.params.product_id,
            }),
        }).send(res)
    }
}

export default new ProductController()
