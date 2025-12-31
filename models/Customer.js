const mongoose = require('mongoose')

const customerSchema = new mongoose.Schema({
    id:{
        type:String,
        required: true
    },
    email:{
        type:String,
        required: true,
        unique:true
    },
    username:{
        type:String,
        required: true
    },
    password:{
        type:String,
        select:false,
        required: true
    }
})

module.exports = mongoose.model('Customer',customerSchema)
