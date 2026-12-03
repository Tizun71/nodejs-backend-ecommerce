import { model, Schema } from 'mongoose'

const DOCUMENT_NAME = 'ApiKey'
const COLLECTION_NAME = 'ApiKeys'

const apiKeySchema = new Schema(
    {
        key: {
            type: String,
            required: true,
            unique: true,
        },
        status: {
            type: Boolean,
            default: true,
        },
        permissions: {
            type: [String],
            default: [],
        },
    },
    {
        collection: COLLECTION_NAME,
        timestamps: true,
    }
)

export default model(DOCUMENT_NAME, apiKeySchema)
