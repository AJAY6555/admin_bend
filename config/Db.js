import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        const URL = process.env.MONGO_URL;
        await mongoose.connect(URL);
        console.log("connected");
    }
    catch(err)
    {
        console.log("err")
    }
}

export default connectDB;