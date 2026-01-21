import jwt from "jsonwebtoken";

const authMiddleware = (req,res,next)=>{
    const token = req.cookies.token;
    if(!token){
        return res.json({message:"not authorized"})
    }

    try{

        const decode = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decode;
        next()

    }
    catch(err)
    {
        res.json({message:"token invalid"})
    }


}

export default authMiddleware;