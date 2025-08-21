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
            require:false
        },
        createdby:{
            type:Schema.Types.ObjectId,
            ref:"user"
        },
    },{timestamp:true})

const blog=model('blog',blogschema)
module.exports=blog