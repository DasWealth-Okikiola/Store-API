console.log('Store API')
require('dotenv').config()

// Async errors
require('express-async-errors')

const express = require('express');
const app = express();
const connectDB = require('./db/connect')
const productsRouter = require('./routes/products')
const notFoundMiddleware = require('./middleware/not-found')
const errorMiddleware = require('./middleware/error-handler')

// Middleware
app.use(express.json())

// Routes
app.get('/', (re, res) => {
    res.send('<h1>Store API</h1> <p><a href="/api/v1/products">Products Route</a></p>')
})

app.use('/api/v1/products', productsRouter)

app.use(notFoundMiddleware)
app.use(errorMiddleware)

const port = process.env.PORT || 3000

const start = async () => {
    try {
        // Connect DB
        await connectDB(process.env.MONGO_URI)
        app.listen(port, console.log(`Server is listening on Port ${port}...`))
    } catch (error) {
        console.log(error)
    }
}

start()