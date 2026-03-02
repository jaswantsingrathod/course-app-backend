const Student = require('../models/student-model');
const studentCltr = {}

studentCltr.list = async(req, res) => {
    try {
        const student = await Student.find()
        res.json(student)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

studentCltr.create = async(req, res)=>{
    const body = req.body;
    try {
        const student = await Student.create(body)
        res.status(201).json(student)
    } catch (err) {
        res.status(400).json({ error: err })
    }
}

studentCltr.show = async(req, res)=>{
    const id = req.params.id;
    try {
        const student = await Student.findById(id)
        res.json(student)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

studentCltr.update = async(req, res)=>{
    const id = req.params.id;
    try {
        const student = await Student.findByIdAndUpdate(id, req.body)
        res.json(student)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}

studentCltr.remove = async(req, res)=>{
    const id = req.params.id;
    try {
        const student = await Student.findByIdAndDelete(id)
        res.json(student)
    } catch (err) {
        res.status(500).json({ error: 'OOPS!! Something went wrong!!!' })
    }
}
module.exports  = studentCltr;



