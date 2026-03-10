import {Router} from 'express'
const router = Router()
import { authToken } from '../middleware/auth'
import {createUser,userLogin,getRefreshToken,updateMe} from '../controllers/users'

router.post('/register',createUser)
router.post('/login',userLogin)
router.post('/refreshToken',getRefreshToken)
router.put('/updateme',authToken,updateMe)

export default router