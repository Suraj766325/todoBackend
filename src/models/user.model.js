import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const userSchema=new mongoose.Schema({
    email:{type:String,required:true,index:true,unique:true,lowercase:true,trim:true},
    password:{type:String,required:true,select:false},
    name:{type:String,required:true},
    avatar:{type:String},
    avatar_public_id:{type:String},
    refreshToken:{type:String}
})

userSchema.pre('save',async function(){
    if(!this.isModified("password")) return  
    this.password= await bcrypt.hash(this.password,10)
})

userSchema.methods.isPasswordCorrect=async function(password){
    return bcrypt.compare(password,this.password)
}

userSchema.methods.generateAccessToken=function(){
    return jwt.sign(
        {
            id:this._id,
        },
        process.env.ACCESS_TOKEN,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

userSchema.methods.generateRefreshToken=function(){
    return jwt.sign(
        {
            id:this._id,
        },
        process.env.REFRESH_TOKEN,
        {
            expiresIn:process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}


const User=mongoose.model('User',userSchema)
export default User