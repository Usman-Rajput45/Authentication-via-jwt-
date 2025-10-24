import jwt from "jsonwebtoken";

import User from "../model/userModel.mjs";

// SignUp 

export const signUp = async (req, res) => {
    try{
    const {name, email, password} = req.body;

    const user = await User.findOne({email});
           if(user)
         return res.status(401).json({message: "User already exists"});
    const newUser = await User.create({name, email, password})
    if(!newUser){
        return res.status(501).json({message: "User not created"})
    }else{
        return res.status(200).json({message: "User created successfully"})
    }
    }
    catch(err){
        return res.status(501).json({message: "User not created"})
    }
}

//Login

export const login =async (req, res) => {
    try{
    const {email, password} = req.body;
    const user = await User.findOne({email})
    if(!user){
        return res.status(401).json({message: "User not found"})
    }
   
    const isMatch = await user.comparePassword(password)
    if(!isMatch){
        return res.status(401).json({message: "Invalid credentials"})
    }

     const payload = {id:user.id, name: user.name, email: user.email}
    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "1h"})
res.status(200).json({message: "Login successful", token, user:payload})

    }

   
   catch (err) {
  console.error("Login error:", err);  // 👈 debug ke liye
  res.status(500).json({ message: "Something went wrong", error: err.message });
}

}

// Profile 

export const profile = (req, res) => {
    res.status(200).json({message: "Profile", user: req.user})
}