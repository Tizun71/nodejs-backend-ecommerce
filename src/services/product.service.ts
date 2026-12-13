import { BadRequestError } from '#core/error.response'
import { ClothingModel, ProductModel, type Product as ProductType } from '#models/product.model'
import type { CreateProductPayload } from '#types/service/product.service.types'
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

    constructor({ product_name, product_thumb, product_description, product_price, product_quantity, product_type, product_shop, product_attributes }: CreateProductPayload) {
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
