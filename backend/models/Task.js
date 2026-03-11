const mongoose = require("mongoose")

const TaskSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

description:{
type:String
},

dueDate:{
type:String
},

status:{
type:String,
default:"Pending"
}

})

module.exports = mongoose.model("Task",TaskSchema)