const mongoose = require('mongoose');

const instructorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    expertise: {
        type: String
    }
}, { timestamps: true });

const Instructor = mongoose.model('Instructor', instructorSchema)

module.exports = Instructor;
