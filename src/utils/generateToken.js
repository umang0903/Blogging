import jwt from "jsonwebtoken"
import crypto from "crypto"

export const signAccessToken = (payload)=>{
    return jwt.sign(payload,process.env.ACCESS_TOKEN_SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRES || "15m"});
};

export const signRefreshTOken = (payload)=>{
    return jwt.sign(payload,process.env.REFRESH_TOKEN_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRES || "7d"});
};

// export const verifyAccessToken = (token)=>{
//     return jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
// };
// export const verifyRefreshToken = (token)=>{
//     return jwt.verify(token,process.env.REFRESH_TOKEN_SECRET);
// };
// export const hashToken =(token)=>{
//     return crypto.createHash("sha256").update(token).digest("hex");
// };

