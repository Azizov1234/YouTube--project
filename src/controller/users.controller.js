
import usersService from "../service/users.service.js";

class UsersController{
    async register(req,res,next){
        try {
            const data= await usersService.register(req)
            if(data){
                return res.status(data.status).json(data)
            }   
        }catch (error) {
            next(error)
        }
        
    }
    async login (req,res,next){
        try {
            const data= await usersService.login(req)
            if(data){
                return res.status(data.status).json(data)
            }
        } catch (error) {
            next(error)
        }
    }
    async getAllUsers(req,res,next){
       try {
        const  data = await usersService.getAllUsers()
        return res.status(data.status).json(data)
       } catch (error) {
            next(error)
       }

    }
}
export default new UsersController