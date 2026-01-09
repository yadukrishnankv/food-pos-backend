import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import variantRoutes from './routes/variantRoutes'; // <--- NEW LINE 1
import itemRoutes from './routes/itemRoutes';
dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use('/api/variants', variantRoutes); // <--- NEW LINE 2
app.use('/api/items', itemRoutes);
app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});