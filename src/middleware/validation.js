import { BadRequestError, InternalServerError } from "../utils/errors.js"
import validations from "../validations/validations.js"

class Validation{
    register=(req,res,next)=>{
      try {
        const {error}= validations.checkSchema.validate(req.body)
        if(error){
          next( new BadRequestError(400,error.details[0].message))
        }
        next();
      } catch (error) {
        next(new InternalServerError(500,error.message))
      }
    }
    login=(req,res,next)=>{
      try {
         const {error}= validations.checkSchema.validate(req.body)
        if(error){
          next( new BadRequestError(400,error.details[0].message))
        }
        next();
      } catch (error) {
        next(new InternalServerError(500,error.message))
      }
    }
    createFile=(req,res,next)=>{
      try {
         const {error}= validations.createFile.validate(req.body)
        if(error){
          next( new BadRequestError(400,error.details[0].message))
        }
        next();
      } catch (error) {
        next(new InternalServerError(500,error.message))
      }
    }
    updateFile=(req,res,next)=>{
      try {
        const {error}= validations.updateFile.validate(req.body)
        if(error){
          next( new BadRequestError(400,error.details[0].message))
        }
        next()
      } catch (error) {
        next( new InternalServerError(500,error.message))
      }
    }



}
export default new  Validation()