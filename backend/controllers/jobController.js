const Job = require('../models/JobModel');
const Company = require('../models/CompanyModel');




const createJob = async (req, res) => {
    try {

        const {
            title,
            description,
            location,
            salary,
            position,
            jobType,
            skillsRequired,
            company
        } = req.body;

        const userId = req.id;

        // Check all required fields
        if (
            !title ||
            !description ||
            !location ||
            !salary ||
            !position ||
            !jobType ||
            !skillsRequired ||
            !company
        ) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        }

        // Check company ownership
        const existingCompany = await Company.findOne({
            _id: company,
            userId: userId
        });

        if (!existingCompany) {
            return res.status(400).json({
                message: "Company not found",
                success: false
            });
        }

        // Create new job
        const newJob = await Job.create({
            title,
            description,
            location,
            salary,
            position,
            jobType,
            skillsRequired,
            company: existingCompany._id,
            createdBy: userId
        });

        return res.status(201).json({
            message: "Job created successfully",
            job: newJob,
            success: true
        });

    }
    catch (err) {
        console.log("Create Job Error:", err);

        return res.status(500).json({
            message: err.message || "Internal Server Error",
            success: false
        });
    }
};

const getAllJobs=async(req,res)=>{
    try{

        const keyword=req.query.keyword || '';
        const query={
            $or:[
                {title:{$regex:keyword,$options:'i'}},

            ]
        };

       const jobs=await Job.find(query).populate('company').populate('createdBy');
        if(!jobs){
            return res.status(404).json({
                message:"Jobs not found",
                success:false
            })
        }
        return res.status(200).json({
            message:"Jobs found successfully",
            jobs:jobs,
            success:true
        })
    }
    catch(err){
        console.log(err);
    }
}

const getJob=async(req,res)=>{

    try{
        const jobId=req.params.id;

        const job=await Job.findById(jobId)
        .populate('company')
        .populate('createdBy')
        .populate({
            path:'applications',
            populate:{
                path:'applicant'
            }
        });

        if(!job){
            return res.status(404).json({
                message:"Job not found",
                success:false
            })
        }

        return res.status(200).json({
            message:"Job found successfully",
            job:job,
            success:true
        })
    }
    catch(err){
        console.log(err)
    }
}


const updateJob=async(req,res)=>{

    try{

        const { title,description,location,sallary, position,jobType,skillsRequired, experience}=req.body;

        const jobId=req.params.id;

        if(!title || !description || !location || !sallary || !position || !jobType || !skillsRequired || !experience){
            return res.status(400).json({
                message:"All fields are required",
                success:false
            })
        }

        console.log(req.body);

        const updateJobData={
            title,
            description,
            location,
            sallary,
            position,
            jobType,
            skillsRequired,
            experience
        }

        const job=await Job.findByIdAndUpdate(jobId,updateJobData,{new:true});

        if(!job){
            return res.status(404).json({
                message:"Job not found",
                success:false
            })
        }

        return res.status(200).json({
            message:"Job updated successfully",
            job:job,
            success:true
        })

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"Internal server error",
            success:false
        })
    }

}

 const getAdminJobs=async (req,res)=>{
    try{
        const userId=req.id;

        const adminJobs=await Job.find({createdBy:userId}).populate("createdBy").populate("company")

        if(adminJobs.length===0){
            return res.status(404).json({
                message:"jobs not found.",
                success:false
            })
        }

        return res.status(200).json({
            message:"jobs founded.",
            job:adminJobs,
            success:true
        })
    }
    catch(err){
        console.log(err)
        return res.status(500).json({
            message:"Internal server error",
            success:false
        })
    }
}
 const deleteJob=async(req,res)=>{
    try{

        const jobId=req.params.id;

        const deleted=await Job.findByIdAndDelete(jobId);

        return res.status(200).json({message:"job deleted successfully",success:true})
    }
    catch(err){
        console.log(err)
    }
 }
 module.exports={
    createJob,
    getAllJobs,
    getJob,
    updateJob,
    getAdminJobs,
    deleteJob

 }