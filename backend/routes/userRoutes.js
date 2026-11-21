const express=require('express');
const userController = require('../controllers/userController');
const isAuthenticated=require('../middleware/isAuthenticated')
const singleUpload=require('../middleware/multer')

const route = express.Router();


//User routes
route.post('/register', singleUpload, userController.registerUser)
route.post('/login',userController.loginUser)

route.post("/update" ,isAuthenticated, singleUpload,userController.updateProfile)
route.get('/logout',userController.logout)



 module.exports=route;
