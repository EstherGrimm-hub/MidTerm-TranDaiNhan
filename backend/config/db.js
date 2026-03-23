const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect('mongodb://127.0.0.1:27017/midtermdb');
        console.log(`Kết nối được rùi: ${conn.connection.host}`);
    } catch (error) {
        console.error(`MongoDB bị lỗi rồi: ${error.message}`);
        process.exit(1); 
    }
};

module.exports = connectDB;