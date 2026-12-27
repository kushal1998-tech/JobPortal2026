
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

// Allowed Frontend URLs
const allowedOrigins = [
    'http://localhost:5173',
    'https://jobportal2027.netlify.app',
    'https://jobportal2026.onrender.com'
];

// CORS Configuration
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.log('Blocked by CORS:', origin);
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 200
}));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Test Route
app.get('/', (req, res) => {
    res.send('Job Portal Backend is Running!');
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.log('Error connecting to MongoDB:', err));

// API Routes
app.use('/userApi', userRoutes);
app.use('/companyApi', companyRoutes);
app.use('/jobApi', jobRoutes);
app.use('/applicationApi', applicationsRoute);

// Server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

