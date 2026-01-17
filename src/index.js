import dbConnect from "./db/index.js";
import app from './app.js'
import cloudinaryConnect from "./utils/cloudinary.js";

const port = process.env.PORT || 3000

dbConnect()
    .then(()=>{
        console.log("db connect")
        cloudinaryConnect()
        app.listen(port,()=>{
            console.log(`app is listening at port ${port}`)
        })
    })
    .catch((err)=>{
        console.log("db connect failed")
        process.exit(1)
    })