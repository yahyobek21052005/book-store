import jwt from 'jsonwebtoken'
const accessKey = process.env.JWT as string
import { Request, Response, NextFunction} from 'express'

export function authToken(req:Request,res:Response,next:NextFunction){
    const bearerToken = req.headers.authorization
    if(!bearerToken || !bearerToken.startsWith("Bearer")){
        return res.json("Invalid credentials")
    }
    const token = bearerToken.split(" ")[1] as string
    try{
        const decoded = jwt.verify(token,accessKey) as jwt.JwtPayload
        type authRequest = Request & {id:number}
        (req as authRequest).id = decoded.id 
        next()
    }catch(err){
        return res.json({error:err})
    }
}






















