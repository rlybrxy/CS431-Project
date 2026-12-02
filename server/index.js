require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const PORT = Number(process.env.PORT || 3000);

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'CS_431_Uni',
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,
  allowPublicKeyRetrieval: true
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public')));

const asyncRoute = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const requiredNumber = (value, field) => {
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1) {
    const error = new Error(`${field} must be a positive whole number.`);
    error.status = 400;
    throw error;
  }
  return number;
};

const sendDatabaseError = (error, res) => {
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'That record already exists.' });
  }
  if (error.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ error: 'One of the referenced records does not exist.' });
  }
  if (error.code === 'ER_BAD_DB_ERROR' || error.code === 'ECONNREFUSED') {
    return res.status(503).json({ error: 'Database is unavailable. Check MySQL and the .env settings.' });
  }
  console.error(error);
  return res.status(error.status || 500).json({ error: error.message || 'Unexpected server error.' });
};

app.get('/api/health', asyncRoute(async (req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok', database: process.env.DB_NAME || 'CS_431_Uni' });
}));

// Student management
app.get('/api/students/:studentId', asyncRoute(async (req, res) => {
  const studentId = requiredNumber(req.params.studentId, 'StudentID');
  const [rows] = await pool.execute('SELECT StudentID, FirstName, LastName, Email, Major FROM STUDENT WHERE StudentID = ?', [studentId]);
  if (!rows.length) return res.status(404).json({ error: 'Student not found.' });
  res.json(rows[0]);
}));

app.post('/api/students', asyncRoute(async (req, res) => {
  const studentId = requiredNumber(req.body.StudentID, 'StudentID');
  const firstName = String(req.body.FirstName || '').trim();
  const lastName = String(req.body.LastName || '').trim();
  const email = String(req.body.Email || '').trim();
  const major = String(req.body.Major || '').trim() || null;
  if (!firstName || !lastName || !email) return res.status(400).json({ error: 'Student ID, first name, last name, and email are required.' });
  const [result] = await pool.execute('INSERT INTO STUDENT (StudentID, FirstName, LastName, Email, Major) VALUES (?, ?, ?, ?, ?)', [studentId, firstName, lastName, email, major]);
  res.status(201).json({ message: 'Student added successfully.', studentId: result.insertId || studentId });
}));

app.patch('/api/students/:studentId', asyncRoute(async (req, res) => {
  const studentId = requiredNumber(req.params.studentId, 'StudentID');
  const firstName = String(req.body.FirstName || '').trim();
  const lastName = String(req.body.LastName || '').trim();
  const major = String(req.body.Major || '').trim();
  if (!major && !firstName && !lastName) return res.status(400).json({ error: 'At least one field is required.' });
  const [result] = await pool.execute(
      'UPDATE STUDENT SET FirstName = COALESCE(?, FirstName), LastName = COALESCE(?, LastName), Major = COALESCE(?, Major) WHERE StudentID = ?',
      [firstName || null, lastName || null, major || null, studentId]);
  if (!result.affectedRows) return res.status(404).json({ error: 'Student not found.' });
  res.json({ message: 'Student updated successfully.' });
}));

// Course and section data used by the registration form
app.get('/api/courses', asyncRoute(async (req, res) => {
  const [rows] = await pool.query('SELECT CourseID, CourseName, Credits FROM COURSE ORDER BY CourseID');
  res.json(rows);
}));

app.get('/api/sections', asyncRoute(async (req, res) => {
  const [rows] = await pool.query(`
    SELECT SE.SectionID, SE.CourseID, C.CourseName, SE.SectionNumber, SE.Semester, SE.Year,
           I.InstructorID, CONCAT(I.FirstName, ' ', I.LastName) AS InstructorName,
           COUNT(R.RegistrationID) AS Enrolled
    FROM SECTION SE
    JOIN COURSE C ON C.CourseID = SE.CourseID
    JOIN INSTRUCTOR I ON I.InstructorID = SE.InstructorID
    LEFT JOIN REGISTRATION R ON R.SectionID = SE.SectionID
    GROUP BY SE.SectionID, SE.CourseID, C.CourseName, SE.SectionNumber, SE.Semester, SE.Year, I.InstructorID, I.FirstName, I.LastName
    ORDER BY SE.Year DESC, SE.Semester, SE.CourseID
  `);
  res.json(rows);
}));

// Registration operations
app.post('/api/registrations', asyncRoute(async (req, res) => {
  const studentId = requiredNumber(req.body.StudentID, 'StudentID');
  const sectionId = requiredNumber(req.body.SectionID, 'SectionID');
  const registrationDate = req.body.RegistrationDate || new Date().toISOString().slice(0, 10);
  const [result] = await pool.execute(
    'INSERT INTO REGISTRATION (StudentID, SectionID, RegistrationDate, FinalGrade) VALUES (?, ?, ?, NULL)',
    [studentId, sectionId, registrationDate]
  );
  res.status(201).json({ message: 'Student registered successfully.', registrationId: result.insertId });
}));

app.patch('/api/registrations/:registrationId/grade', asyncRoute(async (req, res) => {
  const registrationId = requiredNumber(req.params.registrationId, 'RegistrationID');
  const finalGrade = String(req.body.FinalGrade || '').trim().toUpperCase();
  const validGrades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'F'];
  if (!validGrades.includes(finalGrade)) return res.status(400).json({ error: 'Enter a valid letter grade.' });
  const [result] = await pool.execute('UPDATE REGISTRATION SET FinalGrade = ? WHERE RegistrationID = ?', [finalGrade, registrationId]);
  if (!result.affectedRows) return res.status(404).json({ error: 'Registration not found.' });
  res.json({ message: 'Final grade updated successfully.' });
}));

// Required reports from the project README
app.get('/api/reports/student/:studentId', asyncRoute(async (req, res) => {
  const studentId = requiredNumber(req.params.studentId, 'StudentID');
  const [rows] = await pool.execute(`
    SELECT R.RegistrationID, S.StudentID, S.FirstName, S.LastName, C.CourseID, C.CourseName, C.Credits,
           SE.SectionID, SE.SectionNumber, SE.Semester, SE.Year, R.RegistrationDate, R.FinalGrade
    FROM STUDENT S
    JOIN REGISTRATION R ON S.StudentID = R.StudentID
    JOIN SECTION SE ON R.SectionID = SE.SectionID
    JOIN COURSE C ON SE.CourseID = C.CourseID
    WHERE S.StudentID = ?
    ORDER BY SE.Year DESC, C.CourseID
  `, [studentId]);
  res.json(rows);
}));

app.get('/api/reports/section/:sectionId', asyncRoute(async (req, res) => {
  const sectionId = requiredNumber(req.params.sectionId, 'SectionID');
  const [rows] = await pool.execute(`
    SELECT R.RegistrationID, SE.SectionID, C.CourseID, C.CourseName, S.StudentID, S.FirstName, S.LastName,
           S.Email, R.RegistrationDate, R.FinalGrade
    FROM SECTION SE
    JOIN COURSE C ON SE.CourseID = C.CourseID
    JOIN REGISTRATION R ON SE.SectionID = R.SectionID
    JOIN STUDENT S ON R.StudentID = S.StudentID
    WHERE SE.SectionID = ?
    ORDER BY S.LastName, S.FirstName
  `, [sectionId]);
  res.json(rows);
}));

app.get('/api/reports/instructor/:instructorId', asyncRoute(async (req, res) => {
  const instructorId = requiredNumber(req.params.instructorId, 'InstructorID');
  const [rows] = await pool.execute(`
    SELECT I.InstructorID, I.FirstName, I.LastName, SE.SectionID, SE.SectionNumber,
           C.CourseID, C.CourseName, SE.Semester, SE.Year
    FROM INSTRUCTOR I
    JOIN SECTION SE ON I.InstructorID = SE.InstructorID
    JOIN COURSE C ON SE.CourseID = C.CourseID
    WHERE I.InstructorID = ?
    ORDER BY SE.Year DESC, C.CourseID
  `, [instructorId]);
  res.json(rows);
}));

app.use((error, req, res, next) => sendDatabaseError(error, res));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`CS431 server running at http://localhost:${PORT}`);
});
