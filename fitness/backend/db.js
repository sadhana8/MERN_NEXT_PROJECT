const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' }); // adjust path as needed

console.log('MONGO_URL:', process.env.MONGO_URI);
// console.log('DB_NAME:', process.env.DB_NAME);

mongoose.connect(process.env.MONGO_URI, {
    dbName: process.env.DB_NAME,
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('✅ Connected to database');
}).catch((err) => {
    console.error('❌ Error connecting to database:', err.message);
});
