
const mongoose = require("mongoose");

const fundSchema = new mongoose.Schema({
    project: {
        type: String,
        required: true,
        trim: true
    },
    source: {
        type: String,
        required: true,
        enum: ["MLA Fund", "Government Scheme",
               "NGO", "Organization", "Citizen"]
    },
    sender: {
        type: String,
        required: true,
        trim: true
    },
    amount: {
        type: Number,
        required: true,
        min: 1,
        validate: Number.isSafeInteger
    },
    transactionId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    purpose: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model("Fund", fundSchema);
