import {pool} from '../connectDB/db'
import { Request,Response } from 'express'

async function createOrder(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id
        const {shipping_address} = req.body
        const cartQ = await pool.query(`SELECT c.bookId,c.quantity,b.price
            FROM carts c JOIN books b On b.id = c.bookId 
            WHERE c.user_id = $1`,
        [userId])
        if(cartQ.rows.length === 0){
            return res.json({message:'Cart is empty'})
        }
        const total = cartQ.rows.reduce(
            (sum,row)=>sum+Number(row.price)*Number(row.quantity),0
        )
        await pool.query('INSERT INTO orders (user_id,totalAmount,shipping_address) VALUES($1,$2,$3)',
            [userId,total,shipping_address]
        )
        return res.json({message:'Created your order'})
    }catch(err){
        return res.json({error:err})
    }
}

async function viewOrder(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as any).id 
        const result = await pool.query('SELECT * FROM orders WHERE user_id = $1',
            [userId]
        )
        const orders = result.rows
        return res.json({orders})
    }catch(err){
        return res.json({error:err})
    }
}

async function deleteOrder(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as any).id     
        await pool.query('DELETE FROM orders WHERE user_id = $1',
            [userId]
        )
        return res.json({message:'Success'})
    }catch(err){
        return res.json({error:err})
    }
}

async function makePayment(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id 
        const {orderId} = req.body
        const existing = await pool.query(`SELECT id,paymentStatus FROM orders
            WHERE id = $1 AND user_id = $2`,
        [orderId,userId])
        const order = existing.rows[0]
        if(!order){
            return res.json({message:'Order not found'})
        }
        if(order.paymentStatus === 'paid'){
            return res.json({message:'Already paid'})
        }
        await pool.query(`UPDATE orders SET paymentStatus ='paid' WHERE id = $1`,
            [orderId]
        )
        return res.json({message:'Payment Successfull'})
    }catch(err){
        return res.json({error:err})
    }
}

export{createOrder,viewOrder,deleteOrder,makePayment}





















































































































































