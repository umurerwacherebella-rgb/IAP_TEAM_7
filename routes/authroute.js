import express from 'express' ;
import{ Login } from '../controllers/authcontroller.js';


const router = express.Router()

router.post('/login',Login)

export default router;