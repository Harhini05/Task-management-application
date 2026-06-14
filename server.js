const express = require("express");
const mongoose = require("mongoose");

const app = express();

// ✅ Middleware (IMPORTANT)
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://231031cb_db_user:SqnwT8DRZt4vy9tr@cluster0.hswomje.mongodb.net/taskdb?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log("MongoDB error ❌", err));


// ======================
// 📦 TASK MODEL
// ======================
const taskSchema = new mongoose.Schema({
  title: String,
  completed: { type: Boolean, default: false }
});

const Task = mongoose.model("Task", taskSchema);


// ======================
// 🌐 ROUTES
// ======================

// Home route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});


// ➕ Create Task
app.post("/tasks", async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
});


// 📄 Get All Tasks
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});


// ======================
// 🚀 SERVER START
// ======================
app.listen(5000, () => {
  console.log("Server started on port 5000");
});