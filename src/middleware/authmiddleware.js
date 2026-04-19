const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next)=>{
    const header = req.headers.authorization;

    if(!header){
        return res.status(401).json({msg:"no token"});
    }

    const token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(token, "secret");
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({msg: "Invalid token"});
    }
};
module.exports = authMiddleware;