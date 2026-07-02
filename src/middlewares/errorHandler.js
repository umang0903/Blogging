import ApiError from "../utils/ApiError.js";

const errorHandler = (err,req,res,next)=>{
    console.error("Error:",err);

    if(err instanceof ApiError){
        return res.status(err.statusCode).json({
            message:err.message,
            errors:err.errors,
            success:err.success,
            data:err.data
        });
    }

    const statusCode=err.statusCode || res.statusCode || 500 ;
    return res.status(statusCode ).json({
        success:false,
        message:err.message || "Internal Server Error",
        stack: process.env.NODE_ENV === "production" ? null : err.stack,
    })
};
export default errorHandler;