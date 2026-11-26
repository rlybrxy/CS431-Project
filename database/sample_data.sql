USE CS_431_Uni;

INSERT INTO STUDENT
  (StudentID, FirstName, LastName, Email, Major)
VALUES
  (1001, 'Steve', 'Rogers', 'steve.rogers@example.com', 'History'),
  (1002, 'Natasha', 'Romanoff', 'natasha.romanoff@example.com', 'Psychology'),
  (1003, 'Tony', 'Stark', 'tony.stark@example.com', 'Mechanical Engineering'),
  (1004, 'Bruce', 'Banner', 'bruce.banner@example.com', 'Chemistry'),
  (1005, 'Thor', 'Odinson', 'thor.odinson@example.com', 'Physics'),
  (1006, 'Victor', 'Von Doom', 'victor.vondoom@example.com', 'Mechanical Engineering');

INSERT INTO COURSE
  (CourseID, CourseName, Credits)
VALUES
  ('HIST101', 'Intro to History', 3),
  ('PSYC101', 'Intro to Psychology', 3),
  ('ENGR201', 'Engineering Mechanics', 4),
  ('CHEM101', 'General Chemistry', 4),
  ('PHYS101', 'Intro to Physics', 4);

INSERT INTO INSTRUCTOR
  (InstructorID, FirstName, LastName, Email)
VALUES
  (501, 'Charles', 'Xavier', 'charles.xavier@example.com'),
  (502, 'Stephen', 'Strange', 'stephen.strange@example.com'),
  (503, 'Reed', 'Richards', 'reed.richards@example.com'),
  (504, 'Hank', 'Pym', 'hank.pym@example.com'),
  (505, 'Jane', 'Foster', 'jane.foster@example.com');

INSERT INTO SECTION
  (SectionID, CourseID, InstructorID, SectionNumber, Semester, `Year`)
VALUES
  (2001, 'HIST101', 501, '01', 'Fall', 2026),
  (2002, 'PSYC101', 502, '01', 'Fall', 2026),
  (2003, 'ENGR201', 503, '01', 'Fall', 2026),
  (2004, 'CHEM101', 504, '01', 'Fall', 2026),
  (2005, 'PHYS101', 505, '01', 'Fall', 2026);

INSERT INTO REGISTRATION
  (RegistrationID, StudentID, SectionID, RegistrationDate, FinalGrade)
VALUES
  (3001, 1001, 2001, '2026-08-20', 'A'),
  (3002, 1002, 2002, '2026-08-21', 'B'),
  (3003, 1003, 2003, '2026-08-22', 'A'),
  (3004, 1004, 2004, '2026-08-23', NULL),
  (3005, 1006, 2003, '2026-08-24', 'B');
