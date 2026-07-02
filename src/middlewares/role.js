import ApiError from "../utils/ApiError.js";

const authorizeRole = (...allowedRoles)=>{
    return(req,res,next)=>{
        if(!req.user || !req.user.role){
            return next(new ApiError(401,"Unauthorized: no user found"));
        }
        if(!allowedRoles.includes(req.user.role)){
            return next(new ApiError(403,"Forbidden : you do not have permission for this"))
        }
        next();
    }
};
export default authorizeRole;
