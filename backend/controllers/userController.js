
const user = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const  {getDataUri } = require('../utils/dataURI');
require('../utils/cloudinary');
const cloudinary = require('../utils/cloudinary')



const registerUser = async (req, res) => {
    try {
        

        const { fullName, email, password, phoneNumber, role } = req.body;

        if (!fullName || !email || !password || !phoneNumber || !role) {
            return res.status(400).json({
                message: "Please fill all the fields",
                success: false
            });
        }

        const file=req.file;

        const fileUri=getDataUri(file); 
        const cloudResponse=await cloudinary.uploader.upload(fileUri.content,{
            resource_type:"auto"
        })
        console.log("Cloudinary Response:", cloudResponse); 

        const existingUser = await user.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists",
                success: false
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await user.create({
            fullName,
            email,
            password: hashedPassword,
            phoneNumber,
            role,
            profile:{
                profilePicture:cloudResponse.secure_url
                
            }

        });

        return res.status(201).json({
            message: "User registered successfully",
            success: true,
            user: newUser
        });

    } catch (err) {
        console.log("Register Error:", err);

        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Please fill all the fields",
                success: false
            });
        }

        const existingUser = await user.findOne({ email });

        if (!existingUser) {
            return res.status(400).json({
                message: "User does not exist",
                success: false
            });
        }

        const isPasswordMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Invalid credentials",
                success: false
            });
        }

        if (role !== existingUser.role) {
            return res.status(400).json({
                message: "Invalid role",
                success: false
            });
        }

        const User = {
            _id: existingUser._id,
            fullName: existingUser.fullName,
            email: existingUser.email,
            phoneNumber: existingUser.phoneNumber,
            role: existingUser.role,
            profile: existingUser.profile
        };

        const tokenData = {
            userId: existingUser._id
        };

        const token = jwt.sign(
            tokenData,
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(200).cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: 24 * 60 * 60 * 1000
        }).json({
            message: `User logged in successfully ${User.fullName}`,
            user: User,
            success: true
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};


const logout = async (req, res) => {
    try {
        return res.status(200).clearCookie('token').json({
            message: "User logged out successfully",
            success: true
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};



const updateProfile = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, bio, skills } = req.body;

        const userId = req.id;
        const file = req.file;

        const User = await user.findById(userId);

        if (!User) {
            return res.status(404).json({
                message: "User does not exist",
                success: false
            });
        }

        if (fullName) {
            User.fullName = fullName;
        }

        if (email) {
            User.email = email;
        }

        if (phoneNumber) {
            User.phoneNumber = phoneNumber;
        }

        if (!User.profile) {
            User.profile = {};
        }

        if (bio) {
            User.profile.bio = bio;
        }

        if (skills) {
            const skillsArray = skills.split(',').map(skill => skill.trim());
            User.profile.skills = skillsArray;
        }

        if (file) {
            const fileUri = getDataUri(file);
            console.log("File URI:", fileUri);

            const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                resource_type: "auto"
            });

            console.log("Cloudinary Response:", cloudResponse);

            User.profile.resume = cloudResponse.secure_url;
          User.profile.resumeOriginalName = file.originalname;
        }

        await User.save();

        return res.status(200).json({
            message: "Profile updated successfully",
            user: User,
            success: true
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

module.exports={
    registerUser,
    loginUser,
    logout,
    updateProfile   
}