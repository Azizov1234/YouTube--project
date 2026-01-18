import { config } from "dotenv"
import { NotFoundError, UnauthorizedError } from "../utils/errors.js"
import Jwt from "jsonwebtoken"
import pool from "../database/config.js"

config()

export default async (req, res, next) => {
  try {
    const { authorization } = req.headers

    if (!authorization) {
      throw new UnauthorizedError(401, "Authorization header missing")
    }

    const token = authorization.split(" ")[1]

    if (!token) {
      throw new UnauthorizedError(401, "Token missing")
    }

    const data = Jwt.verify(token, process.env.JWT_SECRET)
    
    const user = await pool.query(
      "SELECT * FROM users WHERE id = $1",
      [data.id]
    )

    if (!user.rowCount) {
      throw new NotFoundError(404, "User is not found")
    }

    req.user = user.rows[0]

    next()
    
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      error.status = 401
      error.message = "Token expired"
    }
    next(error)
  }
}
