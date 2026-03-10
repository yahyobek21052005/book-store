import e, {Router} from 'express'
const router = Router()
import { authToken } from '../middleware/auth'
import {createOrder,viewOrder,deleteOrder,makePayment} from '../controllers/orders'

router.post('/createOrder',authToken,createOrder)
router.get('/viewOrder',authToken,viewOrder)
router.delete('/deleteOrder',authToken,deleteOrder)
router.put('/makePayment',authToken,makePayment)

export default router




