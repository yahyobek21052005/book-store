import e, {Router} from 'express'
const router = Router()
import { authToken } from '../middleware/auth'
import {addBooks,viewBooks,updateBooks} from '../controllers/books'

router.post('/addBook',authToken,addBooks)
router.get('/viewBook',authToken,viewBooks)
router.put('/updateBook',authToken,updateBooks)

export default router