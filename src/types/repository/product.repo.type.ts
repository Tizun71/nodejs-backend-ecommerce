import type { Product } from '#models/product.model'
import type { QueryFilter } from 'mongoose'

interface QueryProductData {
    query: QueryFilter<Product>
    limit: number
    skip: number
}

interface SearchProductData {
    keySearch: string
    limit: number
    skip: number
}

interface FindAllProductData {
    limit: number
    sort: string
    page: number
    filter: QueryFilter<Product>
    select: string[]
}

interface FindProductData {
    product_id: string
    unSelect: string[]
}

export type { QueryProductData, SearchProductData, FindAllProductData, FindProductData }
