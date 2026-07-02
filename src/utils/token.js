import jwt from "jsonwebtoken"
import { signAccessToken,signRefreshTOken } from "./generateToken.js"
import ApiError from "./ApiError.js"
import crypto from "crypto"


export const hashToken =(token)=>{
    return crypto.createHash("sha256").update(token).digest("hex");
};

export const issueTokensForUser = (user)=>{
    const payload = {id:user._id.toString(),role:user.role};
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshTOken(payload);
    return {accessToken,refreshToken}
};

export const verifyRefreshToken=(token)=>{
    try{
        const payload=jwt.verify(token,process.env.REFRESH_TOKEN_SECRET);
        return payload;
    }
    catch(err){
        throw new ApiError(401,"invalid or expired refrshed token");
    }
};
