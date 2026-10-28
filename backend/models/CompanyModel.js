const mongoose=require('mongoose');

const companySchema=new mongoose.Schema({
    companyName:{
        type:String,
        required:true
    },
    description:{
        type:String,

    },
    location:{type:String},
    website:{type:String},
    logo:{type:String},
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'user'},
   
},
{timestamps:true})

const companyModel=mongoose.model('company',companySchema);
module.exports=companyModel;
