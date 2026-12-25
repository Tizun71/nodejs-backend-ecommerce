import { ProductModel } from '#models/product.model'
import type { ListProductData, SearchProductData } from '#types/repository/product.repo.type'
import type { PublishProductPayload } from '#types/service/product.service.types'
import { Types } from 'mongoose'

const findAllDraftForShop = ({ query, limit, skip }: ListProductData) => {
    return queryProduct({ query, limit, skip })
}

const findAllPublishForShop = ({ query, limit, skip }: ListProductData) => {
    return queryProduct({ query, limit, skip })
}

const searchProductByUser = async ({ keySearch, limit, skip }: SearchProductData) => {
    return ProductModel.find(
        { isPublished: true, $text: { $search: keySearch } },
        { score: { $meta: 'textScore' } }
    )
        .sort({ score: { $meta: 'textScore' }, _id: 1 })
        .skip(skip)
        .limit(limit)
        .populate('product_shop', 'name email -_id')
        .lean()
        .exec()
}

const queryProduct = ({ query, limit, skip }: ListProductData) => {
    return ProductModel.find(query)
        .sort({ updatedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('product_shop', 'name email -_id')
        .lean()
        .exec()
}

const publishProductByShop = async ({ product_shop, product_id }: PublishProductPayload) => {
    return ProductModel.findOneAndUpdate(
        { product_shop, _id: new Types.ObjectId(product_id) },
        { $set: { isDraft: false, isPublished: true } },
        { new: true }
    )
        .lean()
        .exec()
}

const unpublishProductByShop = async ({ product_shop, product_id }: PublishProductPayload) => {
    return ProductModel.findOneAndUpdate(
        { product_shop, _id: new Types.ObjectId(product_id) },
        { $set: { isDraft: true, isPublished: false } },
        { new: true }
    )
        .lean()
        .exec()
}

export {
    findAllDraftForShop,
    publishProductByShop,
    unpublishProductByShop,
    findAllPublishForShop,
    searchProductByUser,
}
