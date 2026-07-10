const express = require('express');
const app = express();

// JSON data padhne ke liye middleware
app.use(express.json());

// Dummy data store (array of students)
let students = [
  { id: 1, name: "Ali", course: "Computer Science" },
  { id: 2, name: "Sara", course: "Software Engineering" }
];

// Route 1: GET - sab students dikhana
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// Route 2: GET single - ek student dikhana by id
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.status(200).json(student);
});

// Route 3: POST - naya student add karna
app.post('/students', (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    course: req.body.course
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// Route 4: DELETE - student delete karna
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  students = students.filter(s => s.id !== id);
  res.status(200).json({ message: `Student ${id} deleted` });
});

// Root route (optional, testing ke liye)
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Task 3: Dynamic port for production
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});