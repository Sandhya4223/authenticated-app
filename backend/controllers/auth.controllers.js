import uploadOnCloudinary from "../config/cloudinary.js"
import generateToken from "../config/token.js"
import User from "../models/user.model.js"
import bcrypt from 'bcryptjs'

export const signUp = async(req,res) => {
    try {
        const {firstName, lastName, email, password, userName} = req.body
        if(!firstName || !lastName || !email || !password || !userName){
            return res.status(400).json({message:"Send all details"})
        }

        let profileImage;
        if(req.file){
            profileImage= await uploadOnCloudinary(req.file.path)
        }
        let existUser = await User.findOne({email})
        if(existUser){
            return res.status(400).json({message:"User already exist"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            userName,
            password:hashedPassword,
            profileImage
        })

        let token;
        try {
            token = generateToken(newUser._id)
        } catch (error) {
           console.log("token error",error) 
        }
        
        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENVIRONMENT == "production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })

        return res.status(201).json({user: {firstName, lastName, email, password, profileImage, userName}})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal server error"})
    }
}

export const login = async(req,res) => {
    try {
        const {password, email} = req.body
        let existUser = await User.findOne({email})
        if(!existUser){
            return res.status(400).json({message:"User not exist!"})
        }

        const comparePassword = await bcrypt.compare(password, existUser.password)
        if(!comparePassword){
            return res.status(400).json({message:"Incorrect Password"})
        }

        let token;
        try {
            token = generateToken(existUser._id)
        } catch (error) {
            console.log("Token error",error)
        }

        res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENVIRONMENT == "production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })

        return res.status(200).json({user: {
            firstName:existUser.firstName, 
            lastName:existUser.lastName, 
            email:existUser.email, 
            password:existUser.password, 
            userName:existUser.userName,
            profileImage:existUser.profileImage
        }})

    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"login error"})
    }
}

export const logout = async(req,res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({message:"User logout successfully"})
    } catch (error) {
        return res.status(500).json({message:"login error"})
    }
}


export const getUserData = async(req,res) => {
    try {
        let userId = req.userId
        if(!userId){
            return res.status(400).json({message:"User id is not found"})
        }
        let user= await User.findById(userId)
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message:error})
    }
}