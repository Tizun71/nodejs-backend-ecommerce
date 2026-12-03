import { model, Schema, type HydratedDocument, type InferSchemaType } from 'mongoose'

const DOCUMENT_NAME = 'Shop'
const COLLECTION_NAME = 'Shops'

const SHOP_STATUSES = ['active', 'inactive'] as const

const shopSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxLength: 150,
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true,
        },
        passwordHash: {
            type: String,
            required: true,
            select: false,
        },
        status: {
            type: String,
            enum: SHOP_STATUSES,
            default: 'active',
        },
        verify: {
            type: Boolean,
            default: false,
        },
        roles: {
            type: Array,
            default: [],
        },
    },
    {
        collection: COLLECTION_NAME,
        timestamps: true,
    }
)

export default model(DOCUMENT_NAME, shopSchema)
export type Shop = InferSchemaType<typeof shopSchema>
export type ShopDocument = HydratedDocument<Shop>
