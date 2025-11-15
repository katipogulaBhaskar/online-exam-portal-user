import express from "express";
import dotenv from "dotenv";
import cors from "cors"; 
import connectToMongoDB from './src/config/dbConnect.js';
import router from './src/routers/user.routers.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Define CORS options
const corsOptions = {
  origin: 'http://localhost:5173',
  allowedHeaders: ['Content-Type', 'Authorization','user-id'],
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json());


// Use the routes
app.use('/api', router);

app.listen(PORT, () => {
    connectToMongoDB();
    console.log("Server is running...");
});