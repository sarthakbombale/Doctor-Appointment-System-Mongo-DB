const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log(' Database Connected');
    } catch {
        console.error('MongoDB Connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;