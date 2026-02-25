const {createHmac,randomBytes}=require('crypto');
const {Schema,model}=require('mongoose');
const{createtokenforuser}=require("../services/authentication");

const userSchema=new Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    salt:{
        type:String,
    },
    password:{
        type:String,
        required:true,
    },
    profileimageurl:{
        type:String,
        default:"/images/default.png",
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    }
},{
    timestamps:true
}); 

userSchema.pre("save", async function(){
    const user=this;
    if(!user.isModified("password")) return;

    const salt=randomBytes(16).toString("hex");  //salt is a random string
    const hashedPassword=createHmac('sha256',salt)
        .update(user.password)
        .digest('hex');

    this.salt=salt;
    this.password=hashedPassword;
});

userSchema.static("matchpasswordandgeneratetoken",async function(email,password){
    const user=await this.findOne({email});
    if(!user) throw new Error("user not found");

    const salt=user.salt;
    const hashedPassword=user.password;

    const userprovidedpassword=createHmac('sha256',salt)   //the password which user gives we hased it and matched it with previous hased password if equal then password is correct
        .update(password)
        .digest('hex');

    if(hashedPassword!==userprovidedpassword){
        throw new Error("incorrect password");
    }
        
    //imnsted of returning user itself we are returing token
    const token=createtokenforuser(user); //function from authentication service
    return token;
});

const user=model('User',userSchema);

module.exports=user; 