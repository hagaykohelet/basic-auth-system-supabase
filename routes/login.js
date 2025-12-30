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
        if(data.length === 0||error){
            return res.status(401).send("user not found")
        }
        let checkPassword = data.filter((element)=> element.password === password)
        if(checkPassword.length === 0){
            return res.status(401).send("password are not exist")
        }
        return res.send("login successful ")
    }catch(err){
        return res.json({error:err})
    }
    
})



export default loginRouter
