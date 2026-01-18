import pool from "../database/config.js";
import { NotFoundError } from "../utils/errors.js";
import fs, { stat } from "fs"
import { BadRequestError, InternalServerError } from "../utils/errors.js";
import {extname, join} from "path"




class FilesService{
    async createFile(req){
        const {title}=req.body
        const {id}=req.user
        const {file}= req.files
        
        
        
        
        const existFiles=[".mp4",".webm",".mpeg",".avi",".mkv",".m4v",".ogm",".mov",".mpg"]

        if(!existFiles.includes(extname(file.name))){
            throw new BadRequestError(400,"Not supported file")
        }

        const fileName= new Date().getTime()+extname(file.name)

        const existUser= await pool.query("select * from users where id=$1",[id])
        
        if(!existUser.rowCount){
            throw new NotFoundError(404," User  not found")
        }
        file.mv(join(process.cwd(),"src","uploads","videos",fileName),(err)=>{
            if(err){
                throw new InternalServerError(500,err)
            }
        })
        if(file.size/1024/1024<1){
            
            let size=Math.ceil(file.size/1024/1024)
        }
        file.size/1024/1024
        let size=Math.floor(file.size/1024/1024)
        
        
        
        
        await pool.query("insert into files(title,user_id,file_name,size) values($1,$2,$3,$4)",[title,id,fileName,size])
        return {
            status:201,
            message:"File is created"
        }
    }
    async getUserFiles(id){
        const files= await pool.query("select * from files where user_id=$1",[id])
        
        if(!files.rowCount){
            return {
                status:200,
                message:"User has no videos",
                files:[]

            }
        }
        return{
            status:200,
            files:files.rows
        }
    }
    async deleteFile(req){
        const user_id= req.user.id
        
        
        const {fileId}= req.params

        const existFile= await pool.query("select * from files where user_id=$1 and id=$2",[user_id,fileId])

        if(!existFile.rowCount){
            throw new NotFoundError(404,"Not found file of this user")
        }

        


        await pool.query("delete from files where id=$1 ",[fileId])


        fs.unlink(join(process.cwd(),"src","uploads","videos",existFile.rows[0].file_name),(err)=>{
            if(err){
                throw new InternalServerError(500,err)
            }
        })
        return{
            status:200,
            message:"File succesfully deleted"
        }
    }
    async getAllFiles(req){
        const {title}=req.query
        let files
        if(!title){
            files = await pool.query(`
            SELECT 
                f.id,
                f.title,
                f.size,
                f.file_name,
                f.created_at,
                json_build_object(
                    'id', u.id,
                    'username', u.username,
                    'avatar', u.avatar
                ) AS users
            FROM files f
            JOIN users u ON u.id = f.user_id
        
        `);
        return {
            status:200,
            files:files.rows
        }
        }else{
            files = await pool.query(`
                SELECT 
                    f.id,
                    f.title,
                    f.size,
                    f.file_name,
                    f.created_at,
                    json_build_object(
                        'id', u.id,
                        'username', u.username,
                        'avatar', u.avatar
                    ) AS users
                FROM files f
                JOIN users u ON u.id = f.user_id
                WHERE f.title ILIKE $1 OR u.username ILIKE $1
            `, [`%${title}%`]);
        return {
            status:200,
            files:files.rows
        }
        
        }
        
        
        
       
        
    }
    async getFile(req){
        const {file_name}=req.params

        const existVideos=[".mp4",".webm",".mpeg",".avi",".mkv",".m4v",".ogm",".mov",".mpg"]
        const existPictures=[".jpeg",".png",".svg",".jpg"]
        let filePath

        if(existVideos.includes(extname(file_name))){
            filePath= join(process.cwd(),"src","uploads","videos",file_name)
        }else if(existPictures.includes(extname(file_name))){
            filePath= join(process.cwd(),"src","uploads","pictures",file_name)

        }else{
            throw new NotFoundError(404,"File name not found")
        }

        return {
            status:200,
            filePath
        }
            
    }
    async getUserVidoes(req){
        const {userId}= req.params

        const files= await pool.query(`SELECT 
                    f.id,
                    f.title,
                    f.size,
                    f.file_name,
                    f.created_at,
                    json_build_object(
                        'id', u.id,
                        'username', u.username,
                        'avatar', u.avatar
                    ) AS users
                FROM files f
                JOIN users u ON u.id = f.user_id
                WHERE u.id=$1`,[userId])
            if(files){
                return{
                    status:200,
                    files:files.rows
                }
            }else{
                return{
                    status:200,
                    files:[]
                }
            }
        
        
      
    }
    async downloadFile(req){
        let {file_name}=req.params
        const existVideos=[".mp4",".webm",".mpeg",".avi",".mkv",".m4v",".ogm",".mov",".mpg"]
        
        let filePath

        if(existVideos.includes(extname(file_name))){
            filePath= join(process.cwd(),"src","uploads","videos",file_name)
        }else{
            throw new NotFoundError(404,"File name not found")
        }

        return {
            status:200,
            filePath
        }
    }
    async updateFile(req){
        const {fileId}= req.params
        // console.log(fileId);
        
        const {title}=req.body
        
        const data=await pool.query("update files set title=$1 where id=$2 and user_id=$3 RETURNING * ",[title,+fileId,req.user.id])
        
        if(!data.rowCount){
            throw new NotFoundError(404, "This is file is not found")
        }
        return {
            status:200,
            message:"File is succesfully updated"
        }
        

    }
}

   

export  default new FilesService()
