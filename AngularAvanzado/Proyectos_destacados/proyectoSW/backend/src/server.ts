import dotenv from 'dotenv';
dotenv.config(); // lo primero de todo

import express from 'express';
import cors from 'cors';
import connectDB from './config/db';
import criminalRoutes from './routes/criminal.routes';

const app = express();

// Conexión a MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/criminals', criminalRoutes);

// Puerto
const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));