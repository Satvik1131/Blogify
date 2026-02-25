const {Schema,model}=require('mongoose');

const commentschema=new Schema({
    content:{
        type:String,
        required:true,
    },
    blogId:{
        type:Schema.Types.ObjectId,
        ref:'blog',
    },
    createdby:{
        type:Schema.Types.ObjectId,
        ref:'User',     //reference to user model
    },
}, {timestamps:true});

const Comment=model("comment",commentschema);

module.exports=Comment;