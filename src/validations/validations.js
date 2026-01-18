import Joi from "joi"

class Validations{
    checkSchema= Joi.object({
        username:Joi.string().alphanum().required(),
        email:Joi.string().email().required(),
        otp:Joi.number().required(),
        password:Joi.string().pattern( new RegExp('^[a-zA-Z0-9]{6,30}$')).required()

    })
    createFile=Joi.object({
        title:Joi.string().alphanum().required()
        
        
    })
    updateFile=Joi.object({
        title:Joi.string().alphanum().required()
    })
}
export default new Validations()