import { ProductModel } from '#models/product.model'
import type {
    FindAllProductData,
    FindProductData,
    QueryProductData,
    SearchProductData,
} from '#types/repository/product.repo.type'
import type { PublishProductPayload } from '#types/service/product.service.types'
import { getSelectData, unGetSelectData } from '#utils/field-selection'
import { Types } from 'mongoose'

const findAllDraftForShop = ({ query, limit, skip }: QueryProductData) => {
    return queryProduct({ query, limit, skip })
}

const findAllPublishForShop = ({ query, limit, skip }: QueryProductData) => {
    return queryProduct({ query, limit, skip })
}

const searchProductByUser = async ({ keySearch, limit, skip }: SearchProductData) => {
    const product = await ProductModel.find(
        { isPublished: true, $text: { $search: keySearch } },
        { score: { $meta: 'textScore' } }
    )
        .sort({ score: { $meta: 'textScore' }, _id: 1 })
        .skip(skip)
        .limit(limit)
        .populate('product_shop', 'name email -_id')
        .lean()
        .exec()

    return product
}

const findAllProducts = async ({ limit, sort, page, filter, select }: FindAllProductData) => {
    const skip = (page - 1) * limit
    const products = await ProductModel.find(filter)
        .sort({ _id: sort === 'ctime' ? -1 : 1 })
        .skip(skip)
        .limit(limit)
        .select(getSelectData(select))
        .lean()
        .exec()

    return products
}

const findProduct = async ({ product_id, unSelect }: FindProductData) => {
    const product = await ProductModel.findById(product_id)
        .select(unGetSelectData(unSelect))
        .lean()
        .exec()
    return product
}

const queryProduct = async ({ query, limit, skip }: QueryProductData) => {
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
    findAllProducts,
    findProduct,
}
