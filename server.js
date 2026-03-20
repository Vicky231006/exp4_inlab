const express = require("express")
const morgan = require("morgan")
const path = require("path")

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended : true }))
app.use(morgan("dev"))

app.use(express.static(path.join(__dirname , "public")))

app.set("view engine", "ejs")

// Backend data
let student = {
    name : "Vicky Dsilva",
    rollNo : 10654,
    course : "Computer Engineering",
    email : "vickydsilva2@gmail.com",
    phone_number: '+91 9876543210'
}

// ================== ROUTES ==================

// ✅ 1. HOME (WELCOME MESSAGE)
app.get("/" , (req , res) => {
    // Browser → show UI
    if (req.headers.accept.includes("text/html")) {
        return res.sendFile(path.join(__dirname , "public" , "index.html"))
    }

    // Postman / API → send JSON
    res.status(200).json({
        message : "Welcome to Student Information System"
    })
})


// ✅ 2. ABOUT (STUDENT DETAILS)
app.get("/about" , (req , res) => {

    if (req.headers.accept.includes("text/html")) {
        return res.render("about" , { student })
    }

    res.status(200).json(student)
})


// ✅ 3. CONTACT
app.get("/contact" , (req , res) => {

    if (req.headers.accept.includes("text/html")) {
        return res.render("contact" , { student })
    }

    res.status(200).json({
        email : student.email,
        phone_number: student.phone_number

    })
})


// ✅ 4. REGISTER (CREATE)
app.post("/register" , (req , res) => {

    // simulate adding new student (or updating existing)
    const { name , rollNo , course , email } = req.body || {};

    if (name && rollNo && course && email) {
        student = { name , rollNo , course , email }
    }

    res.status(201).json({
        message : "Student Registered Successfully",
        student : student
    })
})


// ✅ 5. UPDATE
app.put("/update" , (req , res) => {
    // 1. Match the variable names to your JSON keys (all lowercase)
    const { name, rollno, course, email, phone_number } = req.body || {};

    // 2. Update the student object using the new variables
    if (name) student.name = name
    if (rollno) student.rollNo = rollno // Updates the hardcoded rollNo with the new rollno
    if (course) student.course = course
    if (email) student.email = email
    if (phone_number) student.phone_number = phone_number

    res.status(200).json({
        message : "Student Information Updated",
        student : student
    })
})


// ================== SERVER ==================

app.listen(3000 , () => {
    console.log("Server running on http://localhost:3000")
})