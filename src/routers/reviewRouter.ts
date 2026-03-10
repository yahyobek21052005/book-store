import {Router} from 'express'
const router = Router()
import { authToken } from '../middleware/auth'
import {createReviews,viewReview,deleteReview,updateReview} from '../controllers/reviews'

router.post('/createReview',authToken,createReviews)
router.get('/viewReview',authToken,viewReview)
router.delete('/deleteReview',authToken,deleteReview)
router.put('/updateReview',authToken,updateReview)

export default router


