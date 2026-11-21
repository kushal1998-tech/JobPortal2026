const express=require('express');
const companyController=require('../controllers/companyController');

const isAuthenticated=require('../middleware/isAuthenticated');
const singleUpload = require('../middleware/multer');

const router=express.Router();

router.post('/companyRegister',isAuthenticated,companyController.registerCompany);
router.get('/allCompanies',isAuthenticated,companyController.getAllCompanies);
router.get('/getCompany/:id',isAuthenticated,companyController.getCompany);
router.post('/updateCompany/:id',isAuthenticated, singleUpload ,companyController.updateCompany);
router.delete('/deleteCompany/:id',isAuthenticated,companyController.deleteCompany);

module.exports=router;