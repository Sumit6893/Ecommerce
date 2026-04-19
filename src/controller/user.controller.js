const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");


exports.signup = async(req, res)=>{
    try {
        const{name, email, password} = req.body;

         // validation
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

        //check user exist
        const existingUser = await userModel.findUserByEmail(email);
        if(existingUser){
            return res.status(400).json({msg:"user already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        //create user
        const userId = await userModel.createUser(
            name,
            email,
            hashedPassword
        );

        res.status(201).json({msg:"Signup successful", userId,});

    } catch (error) {
        console.log(error);
        res.status(500).json({msg: "Server error"});
    }
};

exports.login = async(req, res)=>{
    res.send("you are login");
}




