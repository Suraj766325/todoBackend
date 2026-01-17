import mongoose from 'mongoose'

const dbConnect=async()=>{
    try{
        return await mongoose.connect(process.env.MONGO_DB)
    }
    catch(err){
        throw err
    }
}


export default dbConnect