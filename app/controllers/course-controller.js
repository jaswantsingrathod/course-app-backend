const Course = require('../models/course-model');
const courseCltr = {}

courseCltr.list = async(req, res)=>{
    try {
        const course = await Course.find().populate('instructor', ['_id', 'name'])
        res.json(course)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

courseCltr.create = async(req, res)=>{
    const body = req.body;
        try {
            const course = await Course.create(body)
            res.status(201).json(course)
        } catch (err) {
            res.status(400).json({ error: err })
        }
}

courseCltr.show = async(req, res)=>{
    const id = req.params.id
    try {
        const course = await Course.findById(id).populate('instructor', ['_id', 'name'])
        // const instructor = await Instructor.findById(course.instructor)
        // const result = {...course.toObject(), instructor: {_id: instructor._id, name: instructor.name}}
        // const result = {...course.toObject()}
        // result.instructor ={
        //     _id: instructor._id,
        //     name: instructor.name
        // }
        res.json(course)
    } catch (err) {
        console.log(err);
        
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

courseCltr.update = async(req, res)=>{
    const id = req.params.id;
    try {
        const course = await Course.findByIdAndUpdate(id, req.body, {new: true, runValidators: true}).populate('instructor', ['_id', 'name'])
        res.json(course)
    } catch (err) {
        res.status(400).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

courseCltr.remove = async(req, res)=>{
    const id = req.params.id;
    try {
        const course = await Course.findByIdAndDelete(id);
        res.json(course)
    } catch (err) {
        res.status(400).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}
module.exports = courseCltr;

// API -  application programming interface
// CLI - commmand line 