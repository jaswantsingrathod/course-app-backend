const Instructor = require('../models/instructor-model');
const Course = require('../models/course-model')
const instructorCltr = {}


instructorCltr.list = async (req, res) => {
    try {
        const instructors = await Instructor.find()
        res.json(instructors)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

instructorCltr.create = async(req, res) => {
    const body = req.body
    try {
        const instructor = await Instructor.create(body)
        // const instructor = await new Instructor(req.body).save()
        // await instructor.save()
        res.status(201).json(instructor)
    } catch (err) {
        res.status(400).json({ error: err })
    }
}


instructorCltr.show = async (req, res) => {
    const id = req.params.id
    try {
        const instructors = await Instructor.findById(id)
        const courses = await Course.find({instructor: instructors._id })
        const result = {...instructors.toObject(), courses: courses.map((ele)=>{
            return {
                _id: ele._id,
                title: ele.title
            }
        })}
        res.json(result)
    } catch (err) {
        console.log(err);
        
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

instructorCltr.update = async (req, res) => {
    const id = req.params.id;
    try {
        const instructors = await Instructor.findByIdAndUpdate(id, req.body)
        res.json(instructors)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

instructorCltr.remove = async (req, res) => {
    const id = req.params.id
    try {
        const instructors = await Instructor.findByIdAndDelete(id, req.body)
        res.json(instructors)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}
module.exports = instructorCltr;