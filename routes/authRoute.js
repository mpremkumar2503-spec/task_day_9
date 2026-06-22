import express from 'express'
import { loginData, registerData,getbyId,getbyquery } from '../controllers/authController.js'

// http://localhost:5000/api/auth/register
// http://localhost:5000/api/auth/login
// http://localhost:5000/api/auth/linkparams/234534
// http://localhost:5000/api/auth/linkquery/
const routes = express.Router()



routes.post("/register",registerData)
routes.get("/login",loginData)
routes.get("/linkparams/:user_id",getbyId)
routes.get("/linkquery",getbyquery)

export default routes