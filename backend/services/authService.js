const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

///resgiter user
async function registerUser(Username,email,password){
    const existingUser = await User.findOne({email});
    if(existingUser){
        throw new Error("User already exist");
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await User.create({
        Username,
        email,
        password:hashedPassword,
    });
    return newUser;
}
//Login
async function loginUser(email,password){
    const user = await User.findOne({email});
    if(!user){
        throw new Error("Invalid Email or Password");
    }

    const decoded = await bcrypt.compare(password, user.password);
    if(!decoded){
        throw new Error("Invalid Email or password");
    };
    //Generate JWT token
    const token = jwt.sign({userId: user._id},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    );
    return {user,token};
}
module.exports={
    registerUser,
    loginUser
};