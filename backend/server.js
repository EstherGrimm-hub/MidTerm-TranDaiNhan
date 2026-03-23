require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = 5000;

connectDB(); 

app.use(cors());
app.use(express.json());

app.use('/products', productRoutes);
app.use('/auth', authRoutes);
app.listen(PORT, () => {
    console.log(`Backend server is running at: http://localhost:${PORT}`);
});