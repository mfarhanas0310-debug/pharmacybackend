
const mongoose = require("mongoose");

const SubmitorderSchema = new mongoose.Schema({

    customerName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },

    contactNumber: {
        type: String,
        required: true
    },

    medicineName: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        min: 1
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },

    address: {
        type: String,
        required: true
    },

    city: {
        type: String,
        required: true
    },

    paymentMethod: {
        type: String,
        enum: ["Cash on Delivery", "Online"],
        default: "Cash on Delivery"
    },

    orderStatus: {
        type: String,
        enum: ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"],
        default: "Pending"
    },

    notes: {
        type: String,
        default: ""
    },

    orderDate: {
        type: Date,
        default: Date.now
    }

});

const SubmitorderModel = mongoose.model("orderlist", SubmitorderSchema);

module.exports = SubmitorderModel;
