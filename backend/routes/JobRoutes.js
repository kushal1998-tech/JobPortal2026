const express=require('express')
const jobControllers=require('../controllers/jobController')
const isAuthenticated=require('../middleware/isAuthenticated')
const route = express.Router();

route.post("/registerJob",isAuthenticated,jobControllers.createJob)
route.get("/getAllJobs",isAuthenticated,jobControllers.getAllJobs)
route.get("/getJob/:id",isAuthenticated,jobControllers.getJob)
route.get("/getAdminJobs/:id",isAuthenticated,jobControllers.getAdminJobs)
route.post("/updateJobs/:id",isAuthenticated,jobControllers.updateJob)
route.delete("/deleteJob/:id",isAuthenticated,jobControllers.deleteJob);

module.exports=route;

