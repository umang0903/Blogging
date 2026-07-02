import Post from "../models/post.js"
import asyncHandler from "../middlewares/asyncHandler.js"
import ApiError from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"

export const getPosts = asyncHandler(async(req,res)=>{
    const posts = await Post.find().populate("author","username email role").sort({createdAt:-1});
    ApiResponse(res,posts,"All posts fetched");
});

export const getPost = asyncHandler(async(req,res)=>{
    const post = await Post.findById(req.params.id).populate("author","username email role");
    if(!post){
        throw new ApiError(404,"Post not found ")
    }
    ApiResponse(res,post,"post fetched");
});

//auth required
export const createPost = asyncHandler(async(req,res)=>{
    const { title , content }=req.body;
    if(!title || !content){
        throw new ApiError(400,"missing title or content ");

    }
    const post = new Post({title,content,author:req.user._id});
    await post.save();
    ApiResponse(res,post,"Post created",201);
});

export const updatePost = asyncHandler(async(req,res)=>{
    const post = await Post.findById(req.params.id);
    if(!post) throw new ApiError(404,"post not found");
    const isOwner = post.author.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if(!isOwner && !isAdmin) throw new ApiError(403,"not allowed to edit this post");

    post.title = req.body.title ?? post.title;
    post.content = req.body.content ?? post.content;
    await post.save();

    ApiResponse(res,post,"Post updated");

});

export const deletePost = asyncHandler(async(req,res)=>{
    const post = await Post.findById(req.params.id);
    if(!post){
        throw new ApiError(404,"Post not found");
    }
    const isOwner = post.author.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if(!isOwner && !isAdmin) throw new ApiError(403,"not allowed to edit this post");
    
    await post.remove();
    ApiResponse(res,null,"Ppost deleted");
})