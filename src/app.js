import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
dotenv.config()

const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://todobackend-cx8p.onrender.com",
    ],
    credentials: true,
  })
);
app.use(cookieParser())



//all routes
import userRouter from './routes/user.route.js'
app.use('/api/v1/user',userRouter)


import todoRouter from './routes/todo.routes.js'
app.use('/api/v1/todo',todoRouter)



export default app