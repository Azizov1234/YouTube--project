
import pool from "../database/config.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.js";
import { BadRequestError, ConflictError, InternalServerError, NotFoundError } from "../utils/errors.js";
import {extname, join} from "path"
import { changeJWT } from "../utils/jwt.js";
import nodemailer from "nodemailer"
import fs from "fs"
class UsersService{
    async register(req){
        const {username,password,email,otp}=req.body
        const{file}=req.files
        
        let otps= fs.readFileSync(join(process.cwd(),"src","database","otp.json"))
        otps=JSON.parse(otps)||[]
        
        const existOtp=otps.filter(ot=>ot.otp===otp && ot.email===email)
        let now=  new Date().getTime()
        if(!existOtp)  throw new BadRequestError(400,"Email or otp wrong")
        if(existOtp.expire_time<now){
            throw new BadRequestError(400,"This verification code already disable please try again ❌")
        }
        

        

        let existUser=await pool.query("select * from users where username=$1",[username]) 
        if(existUser.rowCount){
            throw new ConflictError(409,"This is user already registred")
        }
        const fileName= new Date().getTime()+extname(file.name)
        const existPictures=[".jpeg",".png",".svg",".jpg"]

        if(!existPictures.includes(extname(fileName))){
            throw new BadRequestError(400,"Not supported of this file format")
        }
        file.mv(join(process.cwd(),"src","uploads","pictures",fileName),(error)=>{
            if(error)throw new InternalServerError(500,error)
        })
        const newUser= await pool.query("insert into users(username,password,avatar,email) values($1,$2,$3,$4)  RETURNING *",
            [username,(await hashPassword(password)),fileName,email]
        )
        
        const {id}=newUser.rows[0]
        return {
            status:201,
            message:"User succesfully created",
            accessToken: changeJWT(id,username,"30m"),
            refreshToken:changeJWT(id,username,"30m"),
            avatar:fileName
        }
    }

    async login(req){
        const {username,password}=req.body

        let existUser= await pool.query("select * from users where username=$1",[username])
        let passHash= existUser.rows[0].password
        if(!existUser.rowCount){
            throw new NotFoundError(404,"Username or password wrong")
        }
        if(!await comparePassword(password,passHash)){
             throw new NotFoundError(404,"Username or password wrong")
        }
        return {
            status:200,
            message:"You are in login",
            avatar:existUser.rows[0].avatar,
            accessToken:changeJWT(existUser.rows[0].id,username,"10m"),
            refreshToken:changeJWT(existUser.rows[0].id,username,"15m")
        }
        
        
    }
    async getAllUsers(){
        const data = await pool.query("select id,username, avatar from users")
        return {
            status:200,
            data:data.rows
        }
    }

    
}
export default  new UsersService()