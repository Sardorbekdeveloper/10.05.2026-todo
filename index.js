const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bodyParser = require("body-parser");
const { read_file, write_file } = require("./fs/fileSystem.js");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// GET 
app.get("/", (req, res) => {
  const tasks = read_file("tasks.json");
  res.render("index", { tasks });
});

// POST 
app.post("/add", (req, res) => {
  const { task } = req.body;
  const tasks = read_file("tasks.json");
  tasks.push({ id: uuidv4(), task: task });
  write_file("tasks.json", tasks);
  res.redirect("/");
});

// Edit
app.get("/edit/:id", (req, res) => {
  const tasks = read_file("tasks.json");
  const task = tasks.find((t) => t.id === req.params.id);
  res.render("edit", { task });
});

// POST - taskni tahrirlash
app.post("/edit/:id", (req, res) => {
  const { task } = req.body;
  const tasks = read_file("tasks.json");
  const index = tasks.findIndex((t) => t.id === req.params.id);
  tasks[index].task = task;
  write_file("tasks.json", tasks);
  res.redirect("/");
});

//Delete
app.post("/delete/:id", (req, res) => {
  let tasks = read_file("tasks.json");
  tasks = tasks.filter((t) => t.id !== req.params.id);
  write_file("tasks.json", tasks);
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
