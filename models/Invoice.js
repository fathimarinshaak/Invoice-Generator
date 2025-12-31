const mongoose = require('mongoose');
const { type } = require('os');

const invoiceSchema = new mongoose.Schema({
    invoiceNumber: {
        type: String,
        required: true,
        unique: true
    },


    customerName: { type: String, required: true },
    customerEmail: { type: String },
    customerAddress: { type: String },



    items: [
    {
      name: String,
      quantity: Number,
      price: Number,
      total: Number
    }
  ],


    Totalprice: {
        type: Number
    },

    paymentdate:{type:String},

    status: {
        type: Boolean,
        default: false
    },

}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema)
