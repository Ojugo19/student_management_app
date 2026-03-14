import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000; // using 5000 to avoid conflict with many frontends

app.use(express.json());

// ────────────────────────────────────────────────
// Mock data (corrected syntax & cleaned up)
const mockStudents = [
  { id: 1, username: "jburns",   course: "information technology", module: "A001" },
  { id: 2, username: "rsmith",   course: "political sciences",     module: "C001" },
  { id: 3, username: "brown",    course: "business administration", module: "D001" },
  { id: 4, username: "sjane",    course: "information technology", module: "A001" },
  { id: 5, username: "miller",   course: "education",               module: "F003" },
  { id: 6, username: "afoxy",    course: "mechatronics",            module: "E002" },
  { id: 7, username: "pmcdonald",course: "architecture",            module: "B101" },
  { id: 8, username: "sfraser",  course: "art",                     module: "A611" }
];

// ────────────────────────────────────────────────
//  Helper function – find student by id
function findStudentById(id) {
  return mockStudents.find(student => student.id === Number(id));
}


// ────────────────────────────────────────────────
// GET /students          → get all students
// GET /students/:id      → get one student by id
app.get('/api/students', (req, res) => {
  res.status(200).json({
    success: true,
    count: mockStudents.length + 1,
    data: mockStudents
  });
});

app.get('/api/students/:id', (req, res) => {
  const student = findStudentById(req.params.id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${req.params.id} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: student
  });
});
app.get('/api/students', (req, res) => {
  const { course } = req.query;

  if (!course) {
    return res.json(mockStudents);
  }

  const filtered = mockStudents.filter(
    student => student.course === course
  );

  res.json(filtered);
});
// ────────────────────────────────────────────────
// PATCH /students/:id    → partial update
app.patch('/api/students/:id', (req, res) => {
  const student = findStudentById(req.params.id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${req.params.id} not found`
    });
  }

  const { username, course, module } = req.body;

  // Only update fields that are provided
  if (username !== undefined) student.username = username;
  if (course   !== undefined) student.course   = course;
  if (module   !== undefined) student.module   = module;

  res.status(200).json({
    success: true,
    message: "Student partially updated",
    data: student
  });
});


// ────────────────────────────────────────────────
// DELETE /students/:id   → delete a student
app.delete('/api/students/:id', (req, res) => {
  const index = mockStudents.findIndex(s => s.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${req.params.id} not found`
    });
  }

  const deletedStudent = mockStudents.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    data: deletedStudent
  });
});


// ────────────────────────────────────────────────
// POST /students         → create new student
app.post('/api/students', (req, res) => {
  const { username, course, module } = req.body;

  if (!username || !course || !module) {
    return res.status(400).json({
      success: false,
      message: "username, course and module are required fields"
    });
  }

  // Simple ID generation (in real app use better method)
  const newId = mockStudents.length > 0 
    ? Math.max(...mockStudents.map(s => s.id)) + 1 
    : 1;

  const newStudent = {
    id: newId,
    username,
    course,
    module
  };

  mockStudents.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Student created successfully",
    data: newStudent
  });
});
// ────────────────────────────────────────────────
// GET /students          → get all students
// GET /students/:id      → get one student by id
app.get('/api/students', (req, res) => {
  res.status(200).json({
    success: true,
    count: mockStudents.length + 1,
    data: mockStudents
  });
});

app.get('/api/students/:id', (req, res) => {
  const student = findStudentById(req.params.id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${req.params.id} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: student
  });
});


// ────────────────────────────────────────────────
// PUT /students/:id      → replace entire student (full update)
app.put('/api/students/:id', (req, res) => {
  const student = findStudentById(req.params.id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with id ${req.params.id} not found`
    });
  }

  const { username, course, module } = req.body;

  // All fields are required for PUT (full replacement)
  if (!username || !course || !module) {
    return res.status(400).json({
      success: false,
      message: "username, course and module are required for full update"
    });
  }

  student.username = username;
  student.course   = course;
  student.module   = module;

  res.status(200).json({
    success: true,
    message: "Student fully updated",
    data: student
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api/students`);
});