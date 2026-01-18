import filesService from "../service/files.service.js"


class FilesController{
    async createFile(req,res,next){
        try {
            const data= await filesService.createFile(req)

        if(data){
            return res.status(data.status).json(data)
        }
        } catch (error) {
            next(error)
        }

    }
    async getUserFiles(req,res,next){
        
        const data=await filesService.getUserFiles(req.user.id)
        return res.status(data.status).json(data)
        
    }
    async deleteFile(req,res,next){
        try {
            const data= await filesService.deleteFile(req)
            if(data){
                return res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
        
    }
    async getAllFiles(req,res,next){
        try {
            const data =await filesService.getAllFiles(req)
            if(data){
                return res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async getFile(req,res,next){
        try {
            const data = await filesService.getFile(req)
            if(data){
                return res.status(data.status).sendFile(data.filePath)
            }
        } catch (error) {
            next(error)
        }
    }
    async getUserVideos(req,res,next){
        try {
            const data= await filesService.getUserVidoes(req)
        
            return res.status(data.status).json(data)
        
        } catch (error) {
            next(error)
        }
    }
    async downloadFile(req,res,next){
        try {
            const data= await filesService.downloadFile(req)
            if(data){
                return res.status(data.status).download(data.filePath)
            }
        } catch (error) {
            next(error)
        }
    }
    async updateFile(req,res,next){

        try {
            
            
            const data= await filesService.updateFile(req)
            if(data){
                return res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    

    

}
export default new FilesController