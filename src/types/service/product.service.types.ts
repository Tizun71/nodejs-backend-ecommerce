import type { Product } from '#models/product.model'
import type { QueryFilter } from 'mongoose'

interface CreateProductPayload {
    product_name: string
    product_thumb: string
    product_description?: string | null
    product_price: number
    product_quantity: number
    product_type: Product['product_type']
    product_shop: string
    product_attributes: Record<string, unknown>
}

interface PublishProductPayload {
    product_shop: string
    product_id: string
}

interface FindAllDraftsForShopParams {
    product_shop: string
    limit?: number
    skip?: number
}

interface SearchProductsParams {
    keySearch: string
    limit?: number
    skip?: number
}

interface FindAllProductParams {
    limit?: number
    sort?: string
    page?: number
    filter?: QueryFilter<Product>
}

interface FindProductParams {
    product_id: string
}

export type {
    CreateProductPayload,
    PublishProductPayload,
    FindAllDraftsForShopParams,
    SearchProductsParams,
    FindAllProductParams,
    FindProductParams,
}
