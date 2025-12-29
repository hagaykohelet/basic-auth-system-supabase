import  supabase  from '../connect/dbConnect.js'
import express from 'express'

const loginRouter = express()

loginRouter.post('/', async(req, res) => {
    try{
        const {username, password}  = req.body
        if (!username || !password){
            res.json({message:"missing field"})
        }
        const{data, error} = await supabase
        .from("users")
        .select("*")
        .eq("username", username)
        .eq("password", password)
        if(data.length ===0||error){
            return res.send("wrong user name or password ")
        }
        return res.send("login successful ")
    }catch(err){
        return res.json({error:err})
    }
    
})



export default loginRouter
