const company=require('../models/CompanyModel');
const { cloudinary_js_config } = require('../utils/cloudinary');
const { getDataUri } = require('../utils/dataURI');

require('../utils/cloudinary');
const cloudinary = require('../utils/cloudinary')


const registerCompany=async(req,res)=>{
    try{

        const {companyName}=req.body;

        console.log("Company Name:", companyName);
        if(!companyName){
            return res.status(400).json({
                message:"Please fill all the fields",
                success:false
            })
        }

        const existingCompany=await company.findOne({companyName});
        if(existingCompany){
            return res.status(400).json({
                message:"Company already exists",
                success:false
            })
        }   

        const newCompany=await company.create({
         companyName: companyName,
            userId:req.id
        })  
        newCompany.save();
        return res.status(201).json({
            message:"Company registered successfully",
            company:newCompany,
            userId:req.id,
            success:true
        })  
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message:"Internal server error",
            success:false
        })
    }
}

const getAllCompanies = async (req, res) => {
    try {

        const userId = req.id;
        console.log("UserId:", userId);

        const companies = await company.find({ userId: userId });

        // Correct variable name
        console.log("Companies:", companies);

        if (companies.length === 0) {
            return res.status(404).json({
                message: "Companies not found...",
                success: false
            });
        }

        return res.status(200).json({
            message: "Companies found successfully",
            companies,
            success: true
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};



const getCompany=async(req,res)=>{
    try{

        const companyId = req.params.id;

        const Company=await company.findById(companyId)
        if(!Company){
            return res.status(404).json({
                message:"Company not found...",
                success:false
            })
        }

        return res.status(200).json({
            message:"Company found successfully",
           company: Company,
            success:true
        })


    
    }
    catch(error){
        console.log(error);
    }
}

const updateCompany=async(req,res)=>{
    try{

const {companyName,description,location,website}=req.body;

const file =req.file;

//cloudinary 
const fileUri=getDataUri(file)
const cloudResponse=await cloudinary.uploader.upload(fileUri.content)
const logo=cloudResponse.secure_url

const updatedCompanyData={
    companyName,
    description,
    location,
    website,
    logo,
  //  logo: file ? file.path : undefined
}

const Company=await company.findByIdAndUpdate(req.params.id,updatedCompanyData,{new:true});
if(!Company){
    return res.status(404).json({
        message:"Company not found...",
        success:false
    });
    Company.save();


}

return res.status(200).json({
    message:"company updated Successfully.",
    company:Company,
    success:true    
})

    }
    catch(error){
        console.log(error);
    }
}

const deleteCompany=async(req,res)=>{
    try{

        const companyId=req.params.id;
        const Company=await company.findByIdAndDelete(companyId);
        if(!Company){
            return res.status(404).json({
                message:"Company not exist...",
                success:false
            })
        }
        return res.status(200).json({
            message:"Company deleted successfully.",
            success:true
        })
    }
    catch(error){
        console.log(error);
    }
}
module.exports={
    registerCompany,
    getAllCompanies,
    getCompany,
    updateCompany,
    deleteCompany
}