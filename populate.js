require('dotenv').config()
const connectDB = require('./db/connect')
const model = require('./models/product')
const listOfJsonProducts = require('./products.json')

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        await model.deleteMany()
        await model.create(listOfJsonProducts)
        console.log('Successfully Connected to DB !!')
        process.exit(0)
    } catch (error) {
        console.log(errorr)
        process.exit(1)
    }
}

start ()
