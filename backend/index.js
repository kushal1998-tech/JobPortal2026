const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const userRoutes = require('./routes/userRoutes');
const jobRoutes = require('./routes/JobRoutes');
const companyRoutes = require('./routes/companyRoutes');
const applicationsRoute = require('./routes/applicationsRoute');

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const allowedOrigins = [
    'http://localhost:5173',
    'https://job-portal2026-1.vercel.app' // Trailing slash (/) nahi lagana hai
];

const corsOptions = {
    origin: allowedOrigins,
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log("Error connecting to MongoDB:", err));

// API Routes
app.use('/userApi', userRoutes);
app.use('/companyApi', companyRoutes);
app.use('/jobApi', jobRoutes);
app.use('/applicationApi', applicationsRoute);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

