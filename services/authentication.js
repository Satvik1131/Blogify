const JWT=require("jsonwebtoken");

const secret="$uperMan@123";

function createtokenforuser(user){ //this function creates token of user object taken
    const payload={
        _id:user._id,
        email:user.email,
        profileimageurl:user.profileimageurl,
        role:user.role,
    };
    const token=JWT.sign(payload,secret);
    return token;
}

function validatetoken(token){
    const payload=JWT.verify(token,secret);
    return payload;
}

module.exports={
    createtokenforuser,
    validatetoken,
};