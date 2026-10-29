const express=require("express")
const route=express.Router();

const isAuthenticated=require('../middleware/isAuthenticated')
const applicationController=require('../controllers/applicationController')



route.get("/apply/:id",isAuthenticated,applicationController.applyJob)
route.get("/getAppliedJobs/:id",isAuthenticated,applicationController.getAppliedJobs);
route.get("/getApplicants/:id",isAuthenticated,applicationController.getApplicants);
route.post("/updateStatus/:id",isAuthenticated,applicationController.updateStatus)


module.exports=route;