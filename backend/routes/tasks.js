const express = require("express")
const router = express.Router()

const Task = require("../models/Task")

// Add Task
router.post("/", async(req,res)=>{

const task = new Task(req.body)

await task.save()

res.json(task)

})

// Get Tasks
router.get("/", async(req,res)=>{

const tasks = await Task.find()

res.json(tasks)

})

// Delete Task
router.delete("/:id", async(req,res)=>{

await Task.findByIdAndDelete(req.params.id)

res.json({message:"Task deleted"})

})

// Complete Task
router.put("/:id", async(req,res)=>{

const task = await Task.findById(req.params.id)

task.status = "Completed"

await task.save()

res.json(task)

})

module.exports = router