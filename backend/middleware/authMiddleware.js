const jwt = require("jsonwebtoken");

const authMiddleware = (req,res,next)=>{
    const authHeader = req.header("Authorization");

    if(!authHeader)
        return res.status(401).json({msg: "No token, unauthorized"});

    const token = authHeader.split(" ")[1];

    if(!token)
        return res.status(401).json({ msg: "Invalid token format"});

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //attach user ID to request
        req.user = {id:decoded.userId};
        next();
    }catch(error){
        return res.status(401).json({msg: "Invalid or expired token"});
    }
};

module.exports = authMiddleware
