const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const taskRoutes = require("./routes/tasks")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/taskdb")

app.use("/tasks", taskRoutes)

app.listen(3000, ()=>{
console.log("Server running on port 3000")
})