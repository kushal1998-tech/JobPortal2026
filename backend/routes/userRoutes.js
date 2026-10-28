const express=require('express');
const userController = require('../controllers/userController');
const isAuthenticated=require('../middleware/isAuthenticated')

const route = express.Router();


//User routes
route.post('/register',userController.registerUser)
route.post('/login',userController.loginUser)

route.post("/update",isAuthenticated,userController.updateProfile)


 module.exports=route;
