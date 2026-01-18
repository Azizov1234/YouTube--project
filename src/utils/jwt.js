import { config } from "dotenv"
config()
import Jwt from "jsonwebtoken"
export function changeJWT(id,username,time) {
    return Jwt.sign({
        id:id,
        username:username
    },process.env.JWT_SECRET,{expiresIn:time})
}
