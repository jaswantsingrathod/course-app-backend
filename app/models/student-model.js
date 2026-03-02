const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    enrolledCourses: {
        type: [mongoose.Schema.ObjectId]
    },
}, { timestamps: true })

const Student = mongoose.model('Student', studentSchema)

module.exports = Student