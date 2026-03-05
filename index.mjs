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
// Helper function – find student by id
function findStudentById(id) {
  return mockStudents.find(student => student.id === Number(id));
}

// ────────────────────────────────────────────────
// GET /students          → get all students
// GET /students/:id      → get one student by id

app.get('/api/students', (req, res) => {
  res.status(200).json({
    success: true,
    count: mockStudents.length,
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
// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api/students`);
});