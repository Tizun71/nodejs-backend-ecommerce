import type { Product } from '#models/product.model'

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

export type { CreateProductPayload }
