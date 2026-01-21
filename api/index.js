import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import connectDB from "../config/Db.js"
import cookieParser from "cookie-parser";
import authRoutes from "../routes/authRoutes.js";
import blogRoutes from "../routes/blogRoutes.js"
import adminRoutes from "../routes/adminRoutes.js"

const PORT = process.env.PORT

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use(cors(
     {
   origin: ["http://localhost:3000", "http://localhost:5173", "http://localhost:5174"],
  credentials: true
 }
))

connectDB()

app.get("/",(req,res)=>{
 res.json({message:"server is start"})
})

app.use("/api/auth",authRoutes)

app.use("/api/blog", blogRoutes)

app.use("/api/admin", adminRoutes)


app.listen(PORT,()=>{
 console.log(`server is running on port ${PORT}`)
})
