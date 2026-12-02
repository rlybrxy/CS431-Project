CREATE DATABASE IF NOT EXISTS CS_431_Uni;
USE CS_431_Uni;
CREATE TABLE STUDENT(
                        StudentID INT PRIMARY KEY,
                        FirstName varchar(50) NOT NULL,
                        LastName varchar(50) NOT NULL,
                        Email varchar(100) UNIQUE NOT NULL,
                        Major varchar(80)
);
CREATE TABLE COURSE(
                       CourseID varchar(12) PRIMARY KEY,
                       CourseName varchar(100) NOT NULL,
                       Credits INT NOT NULL
);
CREATE TABLE INSTRUCTOR(
                           InstructorID INT PRIMARY KEY,
                           FirstName varchar(50) NOT NULL,
                           LastName varchar(50) NOT NULL,
                           Email varchar(100) UNIQUE NOT NULL
);
CREATE TABLE SECTION(
                        SectionID INT PRIMARY KEY,
                        CourseID varchar(12) NOT NULL,
                        InstructorID INT NOT NULL,
                        SectionNumber varchar(10) NOT NULL,
                        Semester varchar(15) NOT NULL,
                        `Year` INT NOT NULL,
                        FOREIGN KEY (CourseID) REFERENCES COURSE(CourseID),
                        FOREIGN KEY (InstructorID) REFERENCES INSTRUCTOR(InstructorID)
);
CREATE TABLE REGISTRATION(
                             RegistrationID INT AUTO_INCREMENT PRIMARY KEY,
                             StudentID INT NOT NULL,
                             SectionID INT NOT NULL,
                             RegistrationDate DATE NOT NULL,
                             FinalGrade varchar(2),
                             FOREIGN KEY (StudentID) REFERENCES STUDENT(StudentID),
                             FOREIGN KEY (SectionID) REFERENCES SECTION(SectionID),
                             UNIQUE (StudentID, SectionID)
);