const {Schema,model}=require('mongoose');

const blogschema=new Schema({
    title:{
        type:String,
        required:true,
    },
    body:{
        type:String,
        required:true,
    },
    coverimageurl:{
        type:String,
        required:false,
    },
    createdby:{
        type:Schema.Types.ObjectId,
        ref:'User',     //reference to user model
        },
    },
    {timestamps:true}
);

const blog=model("blog",blogschema);

module.exports=blog;
