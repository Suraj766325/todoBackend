import User from "../models/user.model.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";


const generateAccessAndRefreshToken=async(id)=>{
    const user=await User.findById(id)
    const accessToken=user.generateAccessToken()
    const refreshToken=user.generateRefreshToken()
    user.refreshToken=refreshToken
    await user.save()
    return {accessToken,refreshToken}
}


const registerUser=asyncHandler(
    async(req,res)=>{
        console.log("register user call hua")
        const {email,password,name}=req.body
        if(!email?.trim()) throw new ApiError(400,"email is required")
        if(!password?.trim()) throw new ApiError(400,"password is required")
        if(!name?.trim()) throw new ApiError(400,"name is required")
        const avatarLocalPath=req.files?.avatar?.[0].path
    console.log(email,password,name,avatarLocalPath)
        const avatarResult=await uploadOnCloudinary(avatarLocalPath)
        const user=await User.create({
            email,
            password,
            name,
            avatar:avatarResult?.url,
            avatar_public_id:avatarResult?.public_id
        })
        res.status(201)
            .json(new ApiResponse(201,"user created",user))

    }
)

const loginUser=asyncHandler(
    async(req,res)=>{
        console.log("login user call hua")
        const {email,password}=req.body
        if(!email?.trim()) throw new ApiError(400,"email is required")
        if(!password?.trim()) throw new ApiError(400,"password is required")
        const user=await User.findOne({email}).select("+password")
        if(!user) throw new ApiError(404,"user not found")
        const checkPassword=await user.isPasswordCorrect(password)
        if(!checkPassword) throw new ApiError(400,"invalid credientials")
        const {accessToken,refreshToken}=await generateAccessAndRefreshToken(user._id)
        const options={
            httpOnly:true,
            secure:true,
            sameSite:"None"
        }
        res.status(200)
            .cookie("accessToken",accessToken,options)
            .cookie("refreshToken",refreshToken,options)
            .json(new ApiResponse(200,"loggedIn",user))
    }
)


const logoutUser=asyncHandler(
    async(req,res)=>{
        const user=req.user
        const options={
            httpOnly:true,
            secure:true,
            sameSite:"None"
        }
        res.status(200)
            .clearCookie("accessToken",options)
            .clearCookie("refreshToken",options)
            .json(new ApiResponse(200,"loggedOut",{}))
    }
)

const directLogin=asyncHandler(
    async(req,res)=>{
        const user=req.user
        const {accessToken,refreshToken}=await generateAccessAndRefreshToken(user._id)
        const options={
            httpOnly:true,
            secure:true,
            sameSite:"None"
        }
        res.status(200)
            .cookie("accessToken",accessToken,options)
            .cookie("refreshToken",refreshToken,options)
            .json(new ApiResponse(200,"loggedIn",user))

    }
)

export {
    registerUser,
    loginUser,
    logoutUser,
    directLogin
}