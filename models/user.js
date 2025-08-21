const{Schema,model}=require("mongoose")
const { createHmac,randomBytes } = require('node:crypto');
const{createtokenforuser}=require("../services/authentication")
const userschema= new Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true

    },
    salt:{
        type:String,
    },
    password:{
        type:String,
        required:true
    },
    profileimageurl:{
        type:String,
        default:"/images/default.png"
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
},{timestamps:true});

userschema.pre("save",function(next){
    const user=this;
    if(!user.isModified("password")) return next();

    const salt = randomBytes(16).toString('hex');
    const hashpassword=createHmac("sha256",salt).update(user.password).digest("hex")

    this.salt=salt;
    this.password=hashpassword;

    next();
})

userschema.static("matchpassword",async function(email,password){
    const user=await this.findOne({email});
    if(!user){
        throw new Error("User not found")
    }
    const salt=user.salt
    const hashpassword=user.password

    const userprovidedhash=createHmac("sha256",salt).update(password).digest("hex")

    if(hashpassword!==userprovidedhash){
        throw new Error("Incorrect password")
    }
    const token=createtokenforuser(user);

   return token

})



const user=model('user',userschema)


module.exports=user

