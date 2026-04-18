const mongoose = require("mongoose");

const TextSchema = new mongoose.Schema({
    content: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Text", TextSchema);