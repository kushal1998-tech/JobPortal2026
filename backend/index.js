
const express=require('express');
const cookieParser=require('cookie-parser');
const cors=require('cors');
const mongoose=require('mongoose');
const dotenv=require('dotenv');
const userRoutes = require('./routes/userRoutes');
const jobRoutes=require('./routes/JobRoutes')
const companyRoutes=require('./routes/companyRoutes');
const applicationsRoute=require('./routes/applicationsRoute')
const app=express();

const port=3000;
dotenv.config({});


//Middlewares
app.use(express.json());

app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
const corsOptions={
    origin:'http://localhost:5173',
    credentials:true,
    optionSuccessStatus:200
}
app.use(cors(corsOptions));


mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.log("Error connecting to MongoDB:", err);
});

//api
app.use('/userApi', userRoutes);
app.use('/companyApi', companyRoutes);
app.use('/jobApi',jobRoutes);
app.use("/ApplicationApi",applicationsRoute)

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})

