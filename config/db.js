const mongoose = require('mongoose')

async function connectDB() {
    await mongoose.connect(process.env.DB_STRING)
    console.log('database connected!!')
}

module.exports = connectDB