import mongoose, { Schema } from "mongoose";

const refreshTokenSchema = new Schema({
    tokenHash:{
        type:String,
        required:true,
    },
    user:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    expiresAt:{
        type:Date,
        required:true,
    },
    revokedAt:{
        type:Date,
        default:null,
    },
    replacedByTokenHash:{
        type:String,
        default:null,
    },
},{timestamps:true});

const RefreshToken = mongoose.model("RefreshToken",refreshTokenSchema);
export default RefreshToken;
