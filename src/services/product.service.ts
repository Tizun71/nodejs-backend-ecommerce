import { BadRequestError, NotFoundError } from '#core/error.response'
import { ClothingModel, ProductModel, type Product as ProductType } from '#models/product.model'
import {
    findAllDraftForShop,
    findAllProducts,
    findAllPublishForShop,
    findProduct,
    publishProductByShop,
    searchProductByUser,
    unpublishProductByShop,
} from '#models/repositories/product.repo'
import type {
    CreateProductPayload,
    FindAllDraftsForShopParams,
    FindAllProductParams,
    FindProductParams,
    PublishProductPayload,
    SearchProductsParams,
} from '#types/service/product.service.types'
import type { Types } from 'mongoose'

class ProductFactory {
    static productRegistry: Record<string, typeof Product> = {}

    static registerProductType(type: string, productClass: typeof Product) {
        ProductFactory.productRegistry[type] = productClass
    }

    static async createProduct(type: string, payload: CreateProductPayload) {
        const ProductClass = ProductFactory.productRegistry[type]
        if (!ProductClass) {
            throw new BadRequestError(`Invalid Product Types ${type}`)
        }
        return new ProductClass(payload).createProduct()
    }

    static async updateProduct(type: string, payload: CreateProductPayload) {
        const ProductClass = ProductFactory.productRegistry[type]
        if (!ProductClass) {
            throw new BadRequestError(`Invalid Product Types ${type}`)
        }
        return new ProductClass(payload).createProduct()
    }

    static async publishProductByShop({ product_shop, product_id }: PublishProductPayload) {
        const product = await publishProductByShop({ product_shop, product_id })
        if (!product) {
            throw new NotFoundError('Product not found')
        }
        return product
    }

    static async unpublishProductByShop({ product_shop, product_id }: PublishProductPayload) {
        const product = await unpublishProductByShop({ product_shop, product_id })
        if (!product) {
            throw new NotFoundError('Product not found')
        }
        return product
    }

    static async findAllDraftsForShop({
        product_shop,
        limit = 50,
        skip = 0,
    }: FindAllDraftsForShopParams) {
        const query = { product_shop, isDraft: true }

        return await findAllDraftForShop({ query, limit, skip })
    }

    static async findAllPublishForShop({
        product_shop,
        limit = 50,
        skip = 0,
    }: FindAllDraftsForShopParams) {
        const query = { product_shop, isPublished: true }

        return await findAllPublishForShop({ query, limit, skip })
    }

    static async searchProducts({ keySearch, limit = 50, skip = 0 }: SearchProductsParams) {
        return await searchProductByUser({ keySearch, limit, skip })
    }

    static async findAllProducts({
        limit = 50,
        sort = 'ctime',
        page = 1,
        filter = { isPublished: true },
    }: FindAllProductParams) {
        return await findAllProducts({
            limit,
            sort,
            page,
            filter,
            select: ['product_name', 'product_price', 'product_thumb'],
        })
    }
    static async findProduct({ product_id }: FindProductParams) {
        return await findProduct({ product_id, unSelect: ['__v'] })
    }
}

class Product {
    product_name: ProductType['product_name']
    product_thumb: ProductType['product_thumb']
    product_description: string | null
    product_price: ProductType['product_price']
    product_quantity: ProductType['product_quantity']
    product_type: ProductType['product_type']
    product_shop: ProductType['product_shop']
    product_attributes: ProductType['product_attributes']

    constructor({
        product_name,
        product_thumb,
        product_description,
        product_price,
        product_quantity,
        product_type,
        product_shop,
        product_attributes,
    }: CreateProductPayload) {
        this.product_name = product_name
        this.product_thumb = product_thumb
        this.product_description = product_description ?? null
        this.product_price = product_price
        this.product_quantity = product_quantity
        this.product_type = product_type
        this.product_shop = product_shop
        this.product_attributes = product_attributes
    }

    async createProduct(product_id?: Types.ObjectId) {
        return await ProductModel.create({ ...this, _id: product_id })
    }
}

class Clothing extends Product {
    override async createProduct() {
        const newClothing = await ClothingModel.create({
            ...this.product_attributes,
            product_shop: this.product_shop,
        })
        if (!newClothing) throw new BadRequestError('create new Clothing error')

        const newProduct = await super.createProduct(newClothing._id)
        if (!newProduct) throw new BadRequestError('create new Product error')

        return newProduct
    }
}

ProductFactory.registerProductType('Clothing', Clothing)

export default ProductFactory
