import  supabase  from './connect/dbConnect.js'
import express from 'express'
import loginRouter from './routes/login.js'
import productsRouter from './routes/products.js'

const app = express()
app.use(express.json())
app.use('/login', loginRouter)
app.use('/products', productsRouter)

app.get('/', async(req, res) => {
    const data = await supabase
    .from("users")
    .select()
    res.send(data)
})




app.listen(process.env.PORT, () => {
    console.log('service run')
})









