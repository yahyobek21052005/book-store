import './config/config'
import express from 'express'
const PORT = process.env.PORT

import userRouter from './routers/userRouter'
import bookRouter from './routers/bookRouter'
import cartRouter from './routers/cartRouter'
import orderRouter from './routers/orderRouter'
import reviewRouter from './routers/reviewRouter'

const app = express()

app.use('/users', userRouter)
app.use('/books', bookRouter)
app.use('/cart', cartRouter)
app.use('/orders', orderRouter)
app.use('/reviews', reviewRouter)

app.listen(PORT,()=>{
    console.log('Server is running on ',PORT)
})


