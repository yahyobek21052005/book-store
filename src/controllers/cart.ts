import {pool} from '../connectDB/db';
import { Request,Response } from 'express';

async function addToCart(req:Request,res:Response){
    try{
        const {bookId,quantity} = req.body
        type authRequest = Request&{id:number}
        const userId = (req as authRequest).id
        if(!bookId||!quantity){
            return res.json({message:'book id and quantity required'})
        }
        const result = await pool.query('SELECT id,stock FROM books WHERE id = $1',
            [bookId]
        )
        const books = result.rows[0]
        if(books.stock < quantity){
            return res.json({message:'Not available'})
        }
        await pool.query('INSERT INTO carts (bookId,user_id,quantity) VALUES($1,$2,$3)',
            [bookId,userId,quantity]
        )
        return res.json({message:'Added to Cart'})
    }catch(err){
        return res.json({error:err})
    }
}

async function updateCart(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id
        const {bookId,quantity} = req.body
        if(!bookId||!quantity){
            return res.json({message:'Book id and quantity required'})
        }
        const result = await pool.query('SELECT bookId,quantity FROM carts WHERE bookId = $1 AND user_id = $2',
            [bookId,userId]
        )
        const cart = result.rows[0]
        if(!cart){
            return res.json({message:'Empty Cart'})
        }
        await pool.query('UPDATE carts SET quantity = $1 WHERE bookId = $2 AND user_id = $3',
            [quantity,bookId,userId]
        )
        return res.json({message:'Updated'})
    }catch(err){
        return res.json({error:err})
    }
}

async function viewCart(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id
        const result = await pool.query('SELECT bookId,quantity FROM carts WHERE user_id = $1',
            [userId]
        )
        const cart = result.rows
        if(!cart){
            return res.json({message:'No Cart found'})
        }
        return res.json({cart})
    }catch(err){
        return res.json({error:err})
    }
}

async function deleteCart(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id
        await pool.query('DELETE FROM carts WHERE user_id = $1',
            [userId]
        )
        return res.json({message:'Success'})
    }catch(err){
        return res.json({error:err})
    }
}

async function deleteOneItemFromCart(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id
        const {bookId} = req.body
        await pool.query('DELETE FROM carts WHERE bookId = $1 AND user_id = $2',
            [bookId,userId]
        )
        return res.json({message:'Success'})
    }catch(err){
        return res.json({error:err})
    }
}

export{addToCart,updateCart,viewCart,deleteCart,deleteOneItemFromCart}