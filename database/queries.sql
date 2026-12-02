-- CS431 University Course Registration System
-- Required Database Queries
-- Queries will be implemented and tested later.

-- Query 1. Retrieve all courses taken by specific student
SELECT
  R.RegistrationID,
  S.StudentID,
  S.FirstName,
  S.LastName,
  C.CourseID,
  C.CourseName,
  C.Credits,
  SE.SectionID,
  SE.Semester,
  SE.`Year`,
  R.FinalGrade
FROM STUDENT S
JOIN REGISTRATION R
  ON S.StudentID = R.StudentID
JOIN SECTION SE
  ON R.SectionID = SE.SectionID
JOIN COURSE C
  ON SE.CourseID = C.CourseID
WHERE S.StudentID = 1003;

-- Query 2. Retrieve all students registered in specific section
SELECT
  R.RegistrationID,
  SE.SectionID,
  C.CourseID,
  C.CourseName,
  S.StudentID,
  S.FirstName,
  S.LastName,
  R.RegistrationDate,
  R.FinalGrade
FROM SECTION SE
JOIN COURSE C
  ON SE.CourseID = C.CourseID
JOIN REGISTRATION R
  ON SE.SectionID = R.SectionID
JOIN STUDENT S
  ON R.StudentID = S.StudentID
WHERE SE.SectionID = 2002;

-- Query 3. Retrieve all sections taught by specific instructor
SELECT
  I.InstructorID,
  I.FirstName,
  I.LastName,
  SE.SectionID,
  SE.SectionNumber,
  C.CourseID,
  C.CourseName,
  SE.Semester,
  SE.`Year`
FROM INSTRUCTOR I
JOIN SECTION SE
  ON I.InstructorID = SE.InstructorID
JOIN COURSE C
  ON SE.CourseID = C.CourseID
WHERE I.InstructorID = 503;

-- Query 4. Record/Update a specific student's final grade
UPDATE REGISTRATION
SET FinalGrade = 'A'
WHERE RegistrationID = 3004;
-- Show final grade
SELECT
  RegistrationID,
  StudentID,
  SectionID,
  FinalGrade
FROM REGISTRATION
WHERE RegistrationID = 3004;

-- Query 5. Retrieve total students enrollment for each course --
SELECT
    SE.SectionID,
    C.CourseID,
    C.CourseName,
    SE.SectionNumber,
    SE.Semester,
    SE.`Year`,
    COUNT(R.RegistrationID) AS Enrolled
FROM SECTION SE
JOIN COURSE C
    ON SE.CourseID = C.CourseID
LEFT JOIN REGISTRATION R
    ON SE.SectionID = R.SectionID
GROUP BY
    SE.SectionID,
    C.CourseID,
    C.CourseName,
    SE.SectionNumber,
    SE.Semester,
    SE.`Year`;

-- All 5 required tests completed
