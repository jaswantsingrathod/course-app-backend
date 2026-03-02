const express = require('express')
const app = express()
app.use(express.json())
const cors = require('cors')
app.use(cors())
const port = 3050

// configure db
const configurDB = require('./config/db')
configurDB()

// creating schema  blueprint

const instructor = require('./app/models/instructor-model')
const student = require('./app/models/student-model')
const course = require('./app/models/course-model')
const instructorCltr = require('./app/controllers/instructor-controller')
const studentCltr = require('./app/controllers/student-controller')
const courseCltr = require('./app/controllers/course-controller')

//**************** Instructors ************************/
app.get('/api/instructors', instructorCltr.list)
app.post('/api/instructors', instructorCltr.create)
app.get('/api/instructors/:id', instructorCltr.show)
app.put('/api/instructors/:id', instructorCltr.update)
app.delete('/api/instructors/:id', instructorCltr.remove)

//********************** Students  ***************************/
app.get('/api/students', studentCltr.list)
app.post('/api/students', studentCltr.create)
app.get('/api/students/:id', studentCltr.show)
app.put('/api/students/:id', studentCltr.update)
app.delete('/api/students/:id', studentCltr.remove)

//******************** Courses ********************************/
app.post('/api/courses', courseCltr.create)
app.get('/api/courses', courseCltr.list)
app.get('/api/courses/:id', courseCltr.show)
app.put('/api/courses/:id', courseCltr.update)
app.delete('/api/courses/:id', courseCltr.remove)


app.listen(port, () => {
    console.log('server is running on port', port);
})