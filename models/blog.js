const{Schema,model}=require("mongoose")
const { applyTimestamps } = require("./user")

const blogschema=new Schema(
    {
        title:{
            type:String,
            required:true

        },
        body:{
            type:String,
            required:true
        },
        coverImageURL:{
            type:String,
            required:false
        },
        createdby:{
            type:Schema.Types.ObjectId,
            ref:"user",
            required:true
        },
    },{timestamps:true})

const blog=model('blog',blogschema)
module.exports=blog
