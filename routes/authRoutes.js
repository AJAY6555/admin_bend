
import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js"


const router = express.Router()



/* ================= SIGNUP ================= */

router.post("/signup", async (req , res)=>{
    try{
        const {name, email,password,gender,age,role} = req.body

        const existingUser = await User.findOne({ email })

        if(existingUser){
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)


        const user = new User({
            name,
            email,
            password: hashedPassword,
            gender,
            age,
            role

        })

        await user.save()
        res.status(201).json({ message: "User registered successfully" });

    }catch(err){
        res.status(500).json({ error: err.message });
    }
} )





/* ================= LOGIN ================= */

router.post("/login", async(req,res)=>{
    try{
        const {email , password} = req.body

        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({ message: "Invalid email id" });
        }


        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch){
            return res.status(400).json({ message: "Invalid password" });
        }


        const token = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        )

        res.cookie("token", token,{
            httpOnly :true,
           secure : false,
           sameSite : "strict",
           maxAge : 60 * 60 * 1000
        })

        res.json({
      message: "Login successful"
    });
    }catch(err){
        res.status(500).json({ error: err.message });
    }
})



router.get("/login", authMiddleware, async(req,res)=>{
    try{
        const user = await User.findById(req.user.id).select("-password")
        res.json(user)

    }catch(err){
        res.status(500).json({message:err.message})
    }

})



/* ================= LOGOUT ================= */

router.post("/logout",(req,res)=>{
    res.clearCookie("token")
    res.json({message: "logged out successfully"})
})

export default  router;