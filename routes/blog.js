const { name } = require("ejs");
const{Router}=require("express")
const router=Router()
const multer= require("multer");
const fs = require("fs");
const path = require("path");
const Blog = require("../models/blog");
const Comment=require("../models/comment")



const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './public/uploads');
  },
  filename: (req, file, cb) => {
    const filename = `${Date.now()}-${file.originalname}`;
    cb(null,filename)
   
  },
});
const upload = multer({ storage: storage });



router.get("/addnew",(req,res)=>{
    return res.render("addblog",{
        user:req.user
    })
})
router.post("/",upload.single('coverImage'),async(req,res)=>{
    console.log(req.body)
    console.log(req.file)
    const{title,body}=req.body
    const blog = await Blog.create({
        body,
        title,
        createdby: req.user._id,
        coverImageURL: `/uploads/${req.file.filename}`
    });
    return res.redirect("/")
})
router.get("/edit/:id", async (req, res) => {

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
        return res.status(404).send("Blog not found");
    }

    if (blog.createdby.toString() !== req.user._id.toString()) {
        return res.status(403).send("You are not allowed to edit this blog");
    }
  
    return res.render("editblog", {
        user: req.user,
        blog
    });
});


router.post("/edit/:id", upload.single("coverImage"), async (req, res) => {

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
        return res.status(404).send("Blog not found");
    }
    if (blog.createdby.toString() !== req.user._id.toString()) {
        return res.status(403).send("You are not allowed to edit this blog");
    }

    const { title, body } = req.body;

    blog.title = title;
    blog.body = body;


    if (req.file) {

        if (blog.coverImageURL) {

            const oldImagePath = path.join(
                  __dirname,
                  "..",
                  "public",
                  blog.coverImageURL.replace(/^\/+/, "")
              );

            fs.unlink(oldImagePath, (err) => {
                if (err) {
                    console.log("Old image not found");
                }
            });
        }

        blog.coverImageURL = `/uploads/${req.file.filename}`;
    }

    await blog.save();

    return res.redirect(`/blog/${blog._id}`);
});


router.post("/delete/:id", async (req, res) => {

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
        return res.status(404).send("Blog not found");
    }


    if (blog.createdby.toString() !== req.user._id.toString()) {
        return res.status(403).send("You are not allowed to delete this blog");
    }



    if (blog.coverImageURL) {

        const imagePath = path.join(
              __dirname,
              "..",
              "public",
              blog.coverImageURL.replace(/^\/+/, "")
        );
        fs.unlink(imagePath, (err) => {
            if (err) {
                console.log("Image not found");
            }
        });
    }

    await Blog.findByIdAndDelete(req.params.id);

    return res.redirect("/");
});
router.get("/:id",async(req,res)=>{
  const blog=await Blog.findById(req.params.id).populate("createdby");
  const comments=await Comment.find({blogid:req.params.id}).populate("createdby")
  console.log("blog",blog)
  console.log("comments",comments)
  return res.render("blog",{
    user:req.user,
    blog,
    comments
  })
})

router.post("/comment/:blogid",async(req,res)=>{
  const comment=await Comment.create({
    content:req.body.content,
    blogid:req.params.blogid,
    createdby:req.user._id
  })
  return res.redirect(`/blog/${req.params.blogid}`)
})

module.exports=router;
