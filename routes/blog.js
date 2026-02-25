const{Router}=require('express');
const router=Router();
const multer=require('multer');
const path=require('path');
const blog=require('../models/blog');
const Comment=require('../models/comment');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/images/uploads/`))
  },
  filename: function (req, file, cb) {
    const filename=`${Date.now()}-${file.originalname}`;
    cb(null, filename);
  },
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

router.get("/add-blog",(req,res)=>{
    return res.render("addblog",{
        user:req.user,
    })
})

router.get('/:id',async(req,res)=>{
  const foundBlog=await blog.findById(req.params.id).populate('createdby');
  const comments=await Comment.find({blogId:req.params.id}).populate('createdby');
  return res.render('blog',{
    user:req.user,
    blog:foundBlog,
    comments,
  })
})

router.post("/:blogId/comment",async(req,res)=>{
  if (!req.user) {
    return res.redirect('/user/signin');
  }
  if (!req.body.content || req.body.content.trim() === '') {
    return res.status(400).send('Comment cannot be empty');
  }
   await Comment.create({
    content:req.body.content,
    blogId:req.params.blogId,
    createdby:req.user._id,
  });
  return res.redirect(`/blog/${req.params.blogId}`);
});

router.post("/",upload.single("coverimage"),async (req,res)=>{
    const{title,body}=req.body;
    const Blog=await blog.create({
        body,
        title,
        createdby:req.user._id,
        coverimageurl:`/images/uploads/${req.file.filename}`,
    });
    return res.redirect(`/blog/${Blog._id}`);
})

module.exports=router;