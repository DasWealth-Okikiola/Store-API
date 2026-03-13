const productModel = require('../models/product')

const getAllProducts = async (req, res) => {
        const { featured, name, company, sort, fields, numericFilters } = req.query
        const theQueryObjects = {}

        // 1. Standard Filtering
        if (featured) {
            theQueryObjects.featured = featured === 'true' ? true : false
        }
        if (name) {
            theQueryObjects.name = { $regex: name, $options: 'i' }
        }
        if (company) {
            theQueryObjects.company = company
        }

        // 2. Numeric Filters
        if (numericFilters) {
            const operatorMap = {
                '<': "$lt",
                '>': "$gt",
                '>=': "$gte",
                '<=': "$lte",
                '=': "$eq"
            }
            const regEx = /\b(<|>|<=|>=|=)\b/g
            let filters = numericFilters.replace(regEx, (match) => `-${operatorMap[match]}-`)
            
            const options = ['price', 'rating']
            filters.split(',').forEach((item) => {
                const [field, operator, value] = item.split('-')
                if (options.includes(field)) {
                    theQueryObjects[field] = { [operator]: Number(value) }
                }
            })
        }

        // 3. Chain the Query
        let result = productModel.find(theQueryObjects)

        // 4. Sort
        if (sort) {
            const sortlist = sort.split(',').join(' ')
            result = result.sort(sortlist)
        } else {
            result = result.sort('-createdAt')
        }

        // 5. Fields
        if (fields) {
            const fieldsList = fields.split(',').join(' ')
            result = result.select(fieldsList)
        }

        // 6. Pagination
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 10
        const skip = (page - 1) * limit
        result = result.skip(skip).limit(limit)

        // 7. EXECUTION
        const returnedProducts = await result
        res.status(200).json({ returnedProducts, counts: returnedProducts.length })
}

const getAllProductsStatic = async (req, res) => {
    const products = await productModel.find({})
    res.status(200).json({ products, nbHits: products.length })
}

module.exports = {
    getAllProductsStatic,
    getAllProducts
}
