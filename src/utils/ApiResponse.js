// class ApiResponse {
//     constructor(statusCode,message="Success",data=null,success=true){
//         this.statusCode=statusCode
//         this.message=message
//         this.data=data,
//         this.success= success
//     }
//     send(res){
//         return res.status(this.statusCode).json({
//             success:this.success,
//             message:this.message,
//             data:this.data,
//             timestamps:new Date().toISOString()
//         });
//     }
// }
// export default ApiResponse;



const ApiResponse = (res, data = null, message = "OK", status = 200) => {
  return res.status(status).json({ success: true, message, data });
};

export default ApiResponse