import {pool} from '../connectDB/db';
import { Request,Response } from 'express';

async function createReviews(req:Request,res:Response){
    try{
         type auth = Request&{id:number}
         const userId = (req as auth).id
         const {bookId,stars,review} = req.body
         const result = await pool.query('SELECT id FROM books WHERE id = $1',
            [bookId]
         )
         const book = result.rows[0]
         if(!book){
            return res.json({message:'No book found'})
         }
         await pool.query('INSERT INTO reviews (user_id,bookId,stars,review) VALUES($1,$2,$3,$4)',
            [userId,bookId,stars,review]
         )
         return res.json({message:'Submitted'})
    }catch(err){
        return res.json({error:err})
    }
}

async function viewReview(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id 
        const {reviewId} = req.body
        const result = await pool.query('SELECT id,stars,review FROM reviews WHERE user_id = $1',
            [userId]
        )
        const review = result.rows
        if(!review){
            return res.json({message:'No review found'})
        }
        return res.json({review})
    }catch(err){
        return res.json({error:err})
    }
}

async function deleteReview(req:Request,res:Response){
    try{
        const {reviewId} = req.body
        const result = await pool.query('SELECT id FROM reviews WHERE id=$1',
            [reviewId]
        )
        const review = result.rows[0]
        if(!review){
            return res.json('No review found')
        }
        await pool.query('DELETE FROM reviews WHERE id = $1',
            [reviewId]
        )
        return res.json({message:'Success'})
    }catch(err){
        return res.json({error:err})
    }
}

async function updateReview(req:Request,res:Response){
    try{
        type auth = Request&{id:number}
        const userId = (req as auth).id
        const {reviewId,stars,newReview} = req.body
        const result = await pool.query('SELECT id FROM reviews WHERE id = $1',
            [reviewId]
        ) 
        const review = result.rows[0]
        if(!review){
            return res.json({message:'No review found'})
        }
        await pool.query('UPDATE reviews SET stars = $1, review = $2 WHERE id = $3 AND user_id = $4',
            [stars,newReview,reviewId,userId]
        )
        return res.json({message:'Success'})
    }catch(err){
        return res.json({error:err})
    }
}

export {createReviews,viewReview,deleteReview,updateReview}









