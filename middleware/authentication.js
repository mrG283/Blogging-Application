const { validatetoken } = require("../services/authentication");

function checkforauthentication(cookieName){
    return (req,res,next)=>{
        const tokencookievalue=req.cookies[cookieName]
        if(!tokencookievalue){
            return next();
        }
        try{
            const userpayload=validatetoken(tokencookievalue)
            req.user=userpayload;
        }catch(error){}
        return next();
        
    }
}



module.exports={
    checkforauthentication
}