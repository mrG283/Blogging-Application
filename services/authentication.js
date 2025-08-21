const jwt=require("jsonwebtoken");
const { model } = require("mongoose");

const secret="$uperman@123"

function createtokenforuser(user){
    const payload={
        _id:user.id,
        email:user.email,
        fullname: user.fullname,
        profileimageurl:user.profileimageurl,
        role:user.role
    }
    const token=jwt.sign(payload,secret)
    return token;
}
function validatetoken(token){
    const payload=jwt.verify(token,secret);
    return payload;
}
module.exports={
    createtokenforuser,
    validatetoken
}