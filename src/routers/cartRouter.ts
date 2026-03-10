import {Router} from 'express'
const router = Router()
import { authToken } from '../middleware/auth'
import {addToCart,updateCart,viewCart,deleteCart,deleteOneItemFromCart} from '../controllers/cart'

router.post('/addCart',authToken,addToCart)
router.put('/updateCart',authToken,updateCart)
router.get('/viewCart',authToken,viewCart)
router.delete('/deleteCart',authToken,deleteCart)
router.delete('/deleteOneCart',authToken,deleteOneItemFromCart)

export default router
