import supabase from '../connect/dbConnect.js'
import express from 'express'
import check from '../middleware/checkaccess.js'


const productsRouter = express()


productsRouter.get('/', check,  async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("products")
            .select()
        if (data.length === 0 ){
            return res.status(400).send("no data here")
        }
        return res.status(200).send(data)

    } catch (err) {
        res.status(400).json({ error: err })
    }
})




export default productsRouter