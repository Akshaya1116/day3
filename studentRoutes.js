const express = require("express");
const router = express.Router();

// In-memory student data
let students = [
  { id: 1, name: "Arun", dept: "CSE", age: 23 },
  { id: 2, name: "Bala", dept: "CSE", age: 23 }
];

// GET all students
router.get("/", (req, res) => {
  res.json(students);
});

module.exports = router;
// CREATE a new student
router.post("/", (req, res) => {
  const { name, dept, age } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    dept,
    age
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});
// UPDATE a student by ID
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, dept, age } = req.body;

  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = name ?? student.name;
  student.dept = dept ?? student.dept;
  student.age = age ?? student.age;

  res.json(student);
});

// DELETE a student by ID
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = students.findIndex(s => s.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(index, 1);
  res.json(deletedStudent[0]);
});