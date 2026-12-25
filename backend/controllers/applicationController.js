const application=require("../models/applicationModel")
const user = require("../models/userModel")
const job=require("../models/JobModel")



const applyJob=async(req,res)=>{

    try{

        const userId=req.id;

        const jobId=req.params.id;
        

        if(!jobId){
            return res.status(400).json({
                message:"job id is required",
                success:false
            })
        }

        const existingApplication=await application.findOne({job:jobId,applicant:userId});

        if(existingApplication){
            return res.status(400).json({
                message:"sorry you have already applied for this job.",
                success:false
            })
        }

        const existJob=await job.findById(jobId);

        if(!existJob){
            return res.status(404).json({
                message:"job does not exist.",
                success:false
            })
        }

        const newApplication=await application.create({
            job:jobId,
            applicant:userId
        })

        existJob.applications.push(newApplication._id);

        await existJob.save();

        return res.status(201).json({
            message:"job applied successfully",
            newApplication,
            success:true
        })

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"internal server error",
            success:false
        })
    }
}


const getAppliedJobs=async(req,res)=>{
    try{

        const userId=req.id;

        const applications=await application.find({applicant:userId})
        .sort({createdAt:-1})
        .populate({path:"job"}).
        populate({path:"job",populate:{path:"company"}})
        

        if(applications.length===0){
            return res.status(404).json({
                message:"applications not found.",
                success:false
            })
        }

        return res.status(200).json({
            message:"all applied  jobs fetched successfully",
            success:true,
            application:applications,
            id:userId
        })

    }
    catch(err){
        console.log(err);
        return res.status(500).json({
            message:"internal server error",
            success:false
        })
    }
}

const getApplicants=async(req,res)=>{
    try{
const jobId=req.params.id

const Job = await job.findById(jobId)
    .populate({
        path: 'applications',
        populate: {
            path: 'applicant',
            select: 'fullName email phoneNumber profile'
        }
    })
    .populate({
        path: 'createdBy'
    })
    .populate({
        path: 'company'
    })



if(!Job){
    return res.status(404).json({message:"job not found ",success:false})
}

return res.status(200).json({message:"job found successfully " ,job:Job, success:true})
    }
    catch(error){
        console.log(error)
    }
}
const updateStatus=async(req,res)=>{
    try{

        const {status}=req.body

        const applicationId=req.params.id

        const Application=await application.findOne({_id:applicationId})

        if(!Application){
            return res.status(404).json({message:"applications not found",success:false})
        }

        Application.status=status.toLowerCase();
        await Application.save();

        return res.status(201).json({message:"status updated.",success:true})
    }
    catch(err){
        console.log(err)
    }
}

module.exports={
    applyJob,
    getAppliedJobs,
    getApplicants,
    updateStatus



}