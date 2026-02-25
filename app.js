require("dotenv").config();

const express = require('express');
const path=require("path");
const mongoose=require('mongoose');
const cookieParser=require("cookie-parser");
const{checkforauthenticationcookie}=require("./middlewares/authentication");

const Blog=require("./models/blog");
const User=require("./models/user");
const Comment=require("./models/comment");

const userroute=require("./routes/user");
const blogroute=require("./routes/blog");

const app=express();
const port = process.env.PORT || 8000; //for deployment

mongoose.connect(process.env.MONGO_URL )
    .then((e)=>console.log("MongoDB connected"));

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.use(express.urlencoded({ extended: false }));   //used to parse form data
app.use(cookieParser());
app.use(checkforauthenticationcookie("token")); //middleware to check for authentication cookie
app.use(express.static(path.resolve("./public"))); //means whatever in public folder serve that statically

app.get("/",async(req,res)=>{
    const allblogs=(await Blog.find({}));
    res.render("home",{
        user:req.user,
        blogs:allblogs,
    });
})

app.use("/user",userroute);
app.use("/blog",blogroute);

app.listen(port,()=>console.log(`server started at port ${port}`));

