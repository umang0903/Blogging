import User from "../models/user.js";
import asyncHandler from "../middlewares/asyncHandler.js"
import ApiError from "../utils/ApiError.js";
import ApiResponse from  "../utils/ApiResponse.js"
import { issueTokensForUser,hashToken,verifyRefreshToken } from "../utils/token.js";


export const signup = asyncHandler(async(req,res)=>{
    const {username,email,password}=req.body;
    if(!username || !email || !password){
        throw new ApiError(400,"All fields are required ");
    }
    const exists = await User.findOne({$or:[{email},{username}]});
    if(exists){
        throw new ApiError(400,"User alreaddy exists");
    }
    const user = new User({username,email,password});
    await user.save();
    ApiResponse(res,{id:user._id,username:user.username,email:user.email} , "User created ",201);

});

export const login = asyncHandler(async(req,res)=>{
    const{email,password}=req.body;
    if(!email || !password){
        throw new ApiError(400 ,"Missing email or password");
    };
    const user =await User.findOne({email});
    if(!user){
        throw new ApiError(401,"Invalid credentials");
    }

    const isPasswordValid = await user.isPasswordCorrect(password);
    if(!isPasswordValid){
        throw new ApiError(401,"Invalid password");
    };

    const {accessToken,refreshToken}=issueTokensForUser(user);
    user.refreshTokenHash=hashToken(refreshToken);
    await user.save();

    const cookieOptions = {
        httpOnly:true,
        secure:true,
        expires:new Date(Date.now()+ 7*24*60*60*1000)
    };
    res.cookie("refreshToken",refreshToken,cookieOptions);
    ApiResponse(res,{accessToken},"Logged in ");

});

export const refresh = asyncHandler(async(req,res)=>{
    const token = req.cookies?.refreshToken || req.body?.refreshToken;
    if(!token){
        throw new ApiError(401,"Refresh token not found");
    }
    const payload = verifyRefreshToken(token);
    const user = await User.findById(payload.id);
    if(!user){
        throw new ApiError(401,"User not found");
    }

    const providedToken = hashToken(token);
    if(!user.refreshTokenHash || user.refreshTokenHash !== providedToken){
        user.refreshTokenHash=null;
        await user.save();
        throw new ApiError(401,"Refresh token reuse detected , login again");
    };
    const {accessToken,refreshToken}=issueTokensForUser(user);
    user.refreshTokenHash=hashToken(refreshToken);
    await user.save();

    const cookieOptions={
        httpOnly:true,
        secure:"true",
        expires:new Date(Date.now()+7*24*60*60*1000)
    };
    res.cookie("refreshToken",refreshToken,cookieOptions);
    ApiResponse(res,{accessToken},"Token refreshed ");
});

export const logout = asyncHandler(async(req,res)=>{
    const token = req.cookie?.refreshToken  || req.body?.refreshToken;
    if(token){
        try {
            const payload  =  verifyRefreshToken(token);
            const user = await User.findById(payload.id);
            if(user){
                user.refreshTokenHash=null;
                await user.save();

            }
        } catch (error) {
            
        }
    }
    res.clearCookie("refreshToken");
    ApiResponse(res,null,"Logged out");
});

export const changePassword = asyncHandler(async(req,res)=>{
    const user = req.user ;
    
    const {oldPassword , newPassword}=req.body;
    if(!oldPassword || !newPassword){
        throw new ApiError(401,"Both old and new passwords are required");
    }
    const correctOldPassword = await user.isPasswordCorrect(oldPassword);
    if(!correctOldPassword){
        throw new ApiError(401,"Old password is invalid");
    }
    user.password=newPassword;
    user.refreshTokenHash=null;
    await user.save();

    res.clearCookie("refreshToken");
    ApiResponse(res,null,"Password changed , please login again ");
});