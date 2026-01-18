import express from "express"
import { config } from "dotenv"
import fileUpload from "express-fileupload"
import userRouter from "./routers/users.routes.js"
import fs from "fs"
import { join } from "path"
import filesRouter from "./routers/files.routes.js"
import cors from "cors"
import nodemailer from "nodemailer"
config()

const server=express()

server.use(express.json())
server.use(fileUpload())
server.use(cors())
server.use(userRouter)
server.use(filesRouter)



server.post("/send",async (req,res)=>{
    const {email}=req.body
    const transporter= nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:"abdulaziz0azizov@gmail.com",
                pass:"dzaq xsvo qlag eqhv"
            }
        })
           

   
   
    const otp= Math.floor(Math.random() * 1000000)

   
    await transporter.sendMail({
        from:"Google Hisobi <google@gmail.com>",
        to:email,
        subject:"Sizning akkountingiz xavf ostida iltimos bu xisobdan chiqib keting",
        html: `<h2>${otp}</h2>
        <b>Bu kodni hech kim berma yoraman</b>
        <input type="text" id="inputs" placeholder="video title"required>
        <button id="button">Please tap it</button>
    `
    })
    let expire_time=new Date().getTime()+5*60*1000
    let data= {
        email,
        otp,
        expire_time
    }
    let otps= fs.readFileSync(join(process.cwd(),"src","database","otp.json"))
    otps=JSON.parse(otps)
    otps.push(data)
    fs.writeFileSync(join(process.cwd(),"src","database","otp.json"),JSON.stringify(otps,null,4))
    
    res.status(200).send("Otp habar yuborildi")
})


server.use((error,req,res,next)=>{
    if(error.status && error.status<500){
        return res.status(error.status).json({
            status:error.status,
            message:error.message,
            name:error.name
        })
    }
    
    else{
        let errorText=`${ new Date().toISOString()}---${req.method}---${req.url}---${error.stack}\n`
        
        
        fs.appendFileSync(join(process.cwd(),"src","logs","logger.txt"),errorText)
        return res.status(500).json({
            status:500,
            message:"InternalServerError"
        })
    }
})
server.listen(process.env.PORT,()=>{console.log('Server is running...');
})