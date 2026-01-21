import mongoose from "mongoose";


const blogsSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            require: true
        },
        content:{
            type: String,
            require: true
        },
        author:{
            type: String,
            require: true
        },
        min:{
            type: Number,
            require: true
        },   

    },
    {
        timeStamp : true
    }
)

export default mongoose.model("Blogs",blogsSchema)