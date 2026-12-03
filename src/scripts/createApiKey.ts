// npx tsx --conditions=source --env-file=.env src/scripts/createApiKey.ts

import crypto from 'node:crypto'
import mongoose from 'mongoose'
import apiKeyModel from '#models/apikey.model'

const uri = `mongodb://${process.env.DEV_DB_HOST}:${process.env.DEV_DB_PORT}/${process.env.DEV_DB_NAME}`

await mongoose.connect(uri)
const doc = await apiKeyModel.create({
    key: crypto.randomBytes(64).toString('hex'),
    permissions: ['READ'],
})
console.log('API key:', doc.key)
await mongoose.disconnect()
