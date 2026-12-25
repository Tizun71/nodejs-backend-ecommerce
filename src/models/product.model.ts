import type { HydratedDocument } from 'mongoose'
import { model, Schema, type InferSchemaType } from 'mongoose'
import slugify from 'slugify'

const DOCUMENT_NAME = 'Product'
const COLLECTION_NAME = 'Products'

const productSchema = new Schema(
    {
        product_name: { type: String, required: true },
        product_thumb: { type: String, required: true },
        product_description: String,
        product_slug: String,
        product_price: { type: Number, required: true },
        product_quantity: { type: Number, required: true },
        product_type: { type: String, required: true, enum: ['Electronics', 'Clothing', 'Furniture'] },
        product_shop: { type: String, required: true, ref: 'Shop' },
        product_attributes: { type: Schema.Types.Mixed, required: true },

        product_ratingsAverage: {
            type: Number,
            min: [1, 'Rating must be above 1.0'],
            max: [5, 'Rating must be below 5.0'],
            // 4.3667 => 4.3
            set: (val: number) => Math.round(val * 10) / 10,
        },
        product_variations: { type: Array, default: [] },
        isDraft: { type: Boolean, default: true, index: true, select: false },
        isPublished: { type: Boolean, default: false, index: true, select: false },
    },
    {
        collection: COLLECTION_NAME,
        timestamps: true,
    }
)

// create index for search
productSchema.index({ product_name: 'text', product_description: 'text'})

// Document middleware: runs before .save() and .create()
productSchema.pre('save', function () {
    this.product_slug = slugify(this.product_name, { lower: true })
})

const clothingSchema = new Schema(
    {
        brand: { type: String, required: true },
        size: String,
        material: String,
        product_shop: { type: Schema.Types.ObjectId, ref: 'Shop' },
    },
    {
        collection: 'Clothings',
        timestamps: true,
    }
)

const electronicsSchema = new Schema(
    {
        manufacturer: { type: String, required: true },
        model: String,
        color: String,
        product_shop: { type: Schema.Types.ObjectId, ref: 'Shop' },
    },
    {
        collection: 'Electronics',
        timestamps: true,
    }
)

const furnitureSchema = new Schema(
    {
        brand: { type: String, required: true },
        size: String,
        material: String,
        product_shop: { type: Schema.Types.ObjectId, ref: 'Shop' },
    },
    {
        collection: 'Furniture',
        timestamps: true,
    }
)

export const ProductModel = model(DOCUMENT_NAME, productSchema)
export const ClothingModel = model('clothing', clothingSchema)
export const ElectronicModel = model('electronic', electronicsSchema)
export const FurnitureModel = model('furniture', furnitureSchema)

export type Product = InferSchemaType<typeof productSchema>
export type ProductDocument = HydratedDocument<Product>

export type Clothing = InferSchemaType<typeof clothingSchema>
export type ClothingDocument = HydratedDocument<Clothing>

export type Electronic = InferSchemaType<typeof electronicsSchema>
export type ElectronicDocument = HydratedDocument<Electronic>

export type Furniture = InferSchemaType<typeof furnitureSchema>
export type FurnitureDocument = HydratedDocument<Furniture>
