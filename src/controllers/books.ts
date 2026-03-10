import { Request,Response } from "express";
import {pool} from '../connectDB/db';

async function addBooks(req:Request,res:Response){
    try{
        const{title,author,price,stock} = req.body
        type authRequest = Request&{id:number}
        const userId = (req as authRequest).id
        const result = await pool.query('SELECT position FROM users WHERE id = $1',
            [userId]
        )
        const user = result.rows[0]
        if(user.position !== 'SELLER'){
            return res.json({message:'Only Seller can add products'})
        }
        if(!title||!author||!price||!stock){
            return res.json({message:'All info about book required'})
        }
        await pool.query('INSERT INTO books (title,author,price,stock) VALUES($1,$2,$3,$4)',
            [title,author,price,stock]
        )
        return res.json({message:'Added'})
    }catch(err){
        return res.json({error:err})
    }
}

async function viewBooks(req:Request,res:Response){
    try{
        const result = await pool.query('SELECT * FROM books')
        const books = result.rows
        return res.json({All_Books:books})
    }catch(err){
        return res.json({error:err})
    }
}

async function updateBooks(req:Request,res:Response){
    try{
        const {bookId,title,author,price,stock} = req.body
        type authRequest = Request&{id:number}
        const userId = (req as authRequest).id
        const result = await pool.query('SELECT position FROM users WHERE id = $1',
            [userId]
        )
        const user = result.rows[0]
        if(user.position !== 'SELLER'){
            return res.json({message:'Only Seller can update'})
        }
        await pool.query('UPDATE books SET title = $1, author = $2, price = $3, stock = $4 WHERE id = $5',
            [title,author,price,stock,bookId]
        )
        return res.json({message:'Updated SUCCESS!!!'})
    }catch(err){
        return res.json({error:err})
    }
}

export{addBooks,viewBooks,updateBooks}
