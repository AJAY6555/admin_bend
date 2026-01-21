import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"
import adminMiddleware from "../middleware/adminOnlyMiddleware.js"
import Blogs from "../models/Blogs.js"

const router = express.Router()


router.get("/blogs" , authMiddleware,  async (req,res)=>{
    try {
    const blogs = await Blogs.find();
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
})


router.post("/blogs",authMiddleware, adminMiddleware, async (req,res)=>{
    const {title, content, author, min} = req.body
    const blogs = new Blogs({
      title,
      content,
      author,
      min,
      createdBy: req.user.id
    })

    await blogs.save()

    res.json({message: "data save successfully" , data : blogs})
})

router.put("/blogs/:id", authMiddleware,adminMiddleware, async (req, res) => {
   const id = req.params.id
   const updataItem = await Blogs.findByIdAndUpdate(id,req.body,{
    new: true
   })

   if(!updataItem){
    return res.json({message: "blog not found"})
   }

   res.json({
    message: "Blog Updated",
    data: updataItem
   })

});


router.delete("/blogs/:id",  authMiddleware,adminMiddleware, async (req, res) => {
 const id = req.params.id
 const deleteItem = await Blogs.findByIdAndDelete(id)
 if(!deleteItem){
   res.json({message: `${id} is not found`})
 }
  
 res.json({message: `${id} is deleted successfully`})
});


 

export default router;