import dotenv from 'dotenv'
dotenv.config()

import cors from 'cors'

import dns from 'node:dns'
dns.setServers(['8.8.8.8', '8.8.4.4'])

import express from 'express'
import connectDB from './config/db.js'
import authRouter from './routes/auth.routes.js'
import cookieParser from 'cookie-parser'

let app = express()
let port = process.env.PORT || 4000
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use("/api", authRouter)


app.listen(port, () => {
    connectDB()
    console.log(`Server is started at ${port}`)
})