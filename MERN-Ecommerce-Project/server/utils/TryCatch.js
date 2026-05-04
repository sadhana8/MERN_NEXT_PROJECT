const TryCatch = (handler) => {
    return async(req,res,next) => {
        try{
            await handler(req,res,next);
        }catch(error){
            res.status(5000).json({
                message: error.message,
            });
        }
        
    };
};

export default TryCatch;