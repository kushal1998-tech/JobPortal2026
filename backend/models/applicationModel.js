const mongoose=require('mongoose')

const applicationSchema=new mongoose.Schema({

    job:{type:mongoose.Schema.Types.ObjectId,ref:'job',required:true},
    applicant:{type:mongoose.Schema.Types.ObjectId,ref:'user',required:true},
    status:{type:String,enum:['applied','shortlisted','rejected'],default:'applied'},
},
{timestamps:true}
    )

const applicationModel=mongoose.model('Application',applicationSchema)
module.exports=applicationModel 