const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    photographer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Photographer",
        required: true
    },

    customerName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    eventType: {
        type: String,
        required: true
    },

    eventDate: {
        type: Date,
        required: true
    },

    venue: {
        type: String,
        required: true
    },

    budget: {
        type: Number,
        required: true
    },

    message: {
        type: String
    },

    status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
},

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Booking", bookingSchema);