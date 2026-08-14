const path= require("path")
const express= require("express")
const userrouter=require("./routes/user")
const mongoose=require("mongoose");
// const { homedir } = require("os");
const cookieparser=require("cookie-parser");
const { checkforauthentication } = require("./middleware/authentication");
const blogroute=require("./routes/blog")
const blog=require("./models/blog")

const app=express();
const PORT = process.env.PORT || 8000;

app.use(express.urlencoded({extended:false}));
app.use(cookieparser())
app.use(checkforauthentication("token"));
app.use(express.static(path.resolve('./public')))



// mongoose.connect('mongodb://127.0.0.1:27017/blogify').then((e)=>console.log("MongoDB Connected"))
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err);
        process.exit(1);
    });

app.set("view engine","ejs")
app.set("views",path.resolve("./views"));

app.use("/user",userrouter)
app.use("/blog",blogroute)
app.get("/",async(req,res)=>{
    const allblogs=await blog.find({})
    res.render("home",{
        user:req.user,
        blogs:allblogs
   })
})

// app.get("/",(req,res)=>{
//     res.render("home",{
//         user:req.user
//     })
// })

// app.get("/",(req,res)=>{
//     return res.render("home")
// })

// app.use("/",homedir)




// app.listen(PORT,()=>console.log(`Server started at port ${PORT}`))
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server started at port ${PORT}`);
});
