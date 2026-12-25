import type { Product } from '#models/product.model'
import type { QueryFilter } from 'mongoose'

interface ListProductData {
    query: QueryFilter<Product>
    limit: number
    skip: number
}

interface SearchProductData {
    keySearch: string
    limit: number
    skip: number
}

export type { ListProductData, SearchProductData }
