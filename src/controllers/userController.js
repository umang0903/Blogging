import User from "../models/user.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

export const getMe = asyncHandler(async(req,res)=>{
    const user=req.user;
    ApiResponse(res,{id:user._id,username:user.username,email:user.email,role:user.role},"Profile fetched");

});

export const listUsers = asyncHandler(async(req,res)=>{
    const users = await User.find().select("-password -refreshTokenHash");
    ApiResponse(res,users,"all users fetched");
});
