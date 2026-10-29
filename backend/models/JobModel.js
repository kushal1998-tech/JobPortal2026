const mongoose=require('mongoose');

const jobSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    skillsRequired:[{type:String}],
    location:{
        type:String,
        required:true
    },
    salary:{type:Number},

    position:{type:Number},
    jobType:{type:String},
    experience:{type:String},

    company:{type:mongoose.Schema.Types.ObjectId,ref:'company',required:true},
    createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'user',required:true },

    applications:[{type:mongoose.Schema.Types.ObjectId,ref:'Application'}]

},
{timestamps:true}

)

const jobModel=mongoose.model('job',jobSchema);
module.exports=jobModel;