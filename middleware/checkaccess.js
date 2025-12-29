import  supabase  from '../connect/dbConnect.js'


export default async function check(req, res, next){
    const username = req.headers.username
        const password = req.headers.password
        const { data, error } = await supabase
            .from("users")
            .select()
            .eq("username", username)
            .eq("password", password)
        if (data.length === 0 || error){
            return res.status(400).json({ message: "Unauthorized" })
        }
        next()
}