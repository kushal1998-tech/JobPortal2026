const mongoose=require('mongoose');

const companySchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,

    },
    location:{type:String},
    website:{type:String},
    logo:{type:String},
    jobs:[{type:mongoose.Schema.Types.ObjectId,ref:'job'}]
},
{timestamps:true})

const companyModel=mongoose.model('company',companySchema);
module.exports=companyModel;
