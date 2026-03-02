const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    instructor: {
        type: mongoose.Schema.ObjectId,
        ref: "Instructor",
        required: true
    }
}, { timestamps: true })

const Course = mongoose.model('Course', courseSchema)

module.exports = Course;
