import bcrypt from 'bcrypt'
import {pool} from '../connectDB//db'
import { Request, Response } from 'express'
import jwt from 'jsonwebtoken'
const refreshKey = process.env.REFRESH_TOKEN as string
const accessKey = process.env.JWT as string

async function createUser(req:Request,res:Response){
    try{
        const {email,password,position} = req.body
        if(!email || !password){
            return res.json({message:'Password and Email required'})
        }
        const userExist = await pool.query('SELECT id FROM users WHERE email = $1',[email])
        if(userExist.rows.length >0){
            return res.json({message:'User already exist'})
        }
        const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(password,salt)
        const result = await pool.query('INSERT INTO users (email, password_hash,position) VALUES($1,$2,$3) RETURNING id,email,position',
            [email,hashedPassword,position]
        )
        return res.json({user:result.rows[0]})
    }catch(err){
        return res.json({error:err})
    }
}

async function userLogin(req:Request,res:Response){
    try{
        const {email,password} = req.body
        if (!email || !password){
            return res.json({message:'email and password required'})
        }
        const result = await pool.query('SELECT id,email,password_hash FROM users WHERE email = $1',
            [email]
        )
        const user = result.rows[0]
        if(!user){
            return res.json({message:'No user found'})
        }
        const ok = await bcrypt.compare(password,user.password_hash)
        if(!ok){
            return res.json({message:'Wrong Crediantials'})
        }
        const accessToken = jwt.sign({id:user.id},accessKey,{expiresIn:'60m'})
        const refreshToken = jwt.sign({id:user.id},refreshKey)
        await pool.query('UPDATE users SET refreshToken = $1 WHERE id = $2',
            [refreshToken, user.id]
        )   
        return res.json({accessToken,
                         refreshToken})
    }catch(err){
        return res.json({error:err})
    }
}

async function getRefreshToken(req:Request,res:Response){
    try{
        const {refreshToken} = req.body
        if(!refreshToken){
            return res.json({message:'Token required'})
        }
        const decoded = jwt.verify(refreshToken,refreshKey) as jwt.JwtPayload
        const result = await pool.query('SELECT id,refreshToken FROM users WHERE id = $1',
            [decoded.id]
        )
        const user = result.rows[0]
        if(!user || user.refreshToken !== refreshToken ){
               return res.json({message:'Invalid Crediantials'})
        }
        const accessToken = await jwt.sign({id:user.id},accessKey,{expiresIn:'60m'})
        return res.json({AccessToken:accessToken})
    }catch(err){
        return res.json({error:err})
    }
}

async function updateMe(req:Request,res:Response){
    try{
        const {email} = req.body
        type authRequest = Request&{id:number}
        const userId = (req as authRequest).id
        const result = await pool.query('SELECT id,email FROM users WHERE id = $1',
            [userId]
        )
        const user = result.rows[0]
        if (!user){
            return res.json({message:'No user found'})
        }
        await pool.query('UPDATE users SET email = $1 WHERE id = $2',
            [email,userId]
        )
        return res.json({message:"Successfully updated."})
    }catch(err){
        return res.json({error:err})
    }
}

export{createUser,userLogin,getRefreshToken,updateMe}