import jwt from "jsonwebtoken";



export const authHeader = (req, res, next) => {
    const auth = req.headers.authorization
    if(!auth){
        return res.status(403).json({message: "Unauthorized"})
    }
    const token = auth.split(" ")[1]
    if(!token){
        return res.status(403).json({message: "Unauthorized"})
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    }catch(err){
        res.status(501).json({message: "Internal Server Error", error:"Error in MIddleware"});
        }
    }
