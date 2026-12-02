# University Course Registration System

**Course:** CS431 - Database Architecture  
**Instructor:** Tian Zhou  
**Team Members:** Hieu Trung Lam, Bry Pangelinan, Matthew Cawley  

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Database Requirements](#2-database-requirements)
3. [Database Structure](#3-database-structure)
4. [Database Relationships](#4-database-relationships)
5. [Supported Database Operations](#5-supported-database-operations)
6. [Project Assumptions](#6-project-assumptions)
7. [Technology](#7-technology)
8. [Project Status](#8-project-status)
9. [Installation and Setup](#9-installation-and-setup)

## 1. Project Overview
This project is a university course registration system that is designed to store and manage information about students, course, instructors, course sections, and student registrations. 

The system allows students to register for course sections and records which instructor teaches each section along with the final grade received by each student. 

The database design was developed as part of the CS431 Database ER Design assignment and serves as the foundation for the completed web application.

## 2. Database Requirements
The database is designed to support the following requirements: 
- Store student information such as student ID, first and last name, email, and their major.
- Store course information such as course ID, course name, and credits.
- Store instructor information such as instructor ID, first and last name, and email.
- Associate each course section with 1 course and 1 instructor.
- Allow students to register for multiple course sections.
- Store the registration date and final grade for each registration.
- Prevent students from registering for the same section more than once.
- Allow the final grade to remain blank until they are assigned

## 3. Database Structure
The database consist of 5 main tables:
### STUDENT
Stores information about the students such as their unique student ID, name, email, and major.

### COURSE
Stores information about university courses such as the course ID, course name, and number of credits.

### INSTRUCTOR
Stores information about instructors such as their unique instructor ID, name, and email.

### SECTION
Stores information about course sections such as the section ID, section number, semester, year, associated courses. and assigned instructor.

### REGISTRATION
Stores student registration for course sections such as the student ID, section ID, registration date, and final grade.

## 4. Database Relationships
The database includes the following relationships:
* **COURSE - SECTION:** One course can have 0 or multiple sections, but each section belongs to exactly 1 course.
* **INSTRUCTOR - SECTION:** One instructor can teach 0 or multiple sections, but each section is taught by exactly one instructor.
* **STUDENT - REGISTRATION:** One student can have 0 or multiple registrations, but each registration belongs to exactly one student.
* **SECTION - REGISTRATION:** One section can have 0 or multiple registrations, but each registration refers to exactly one section.

Primary keys and foreign keys are used to maintain referential integrity between tables.

## 5. Supported Database Operations
The system is designed to support the following operations:
- Retrieve all courses taken by a specific student.
- Retrieve all students registered in a specific course section.
- Retrieve all sections taught by a specific instructor.
- Record or update a student's final grade for a course section.

## 6. Project Assumptions
- Each course section has a unique section ID independent of its course ID.
- Each section belongs to exactly 1 course.
- Each section is assigned exactly 1 instructor.
- Students may have 0 or multiple registrations.
- Final grades may remain blank until they are assigned.
- The system does not include prerequisites, waitlists, or course capacity limits.

## 7. Technology
The web application was developed using the following technologies: 
- HTML
- CSS
- JavaScript
- Node.js
- MySQL

## 8. Project Status
**Currently in progress**
The database design and relational schema have been completed as part of the previous ER design assignment.

The web application has been developed using the existing database design and successfully integrated with MySQL. 

All 4 required database operations have been implemented and tested, along with student creation, course registration, and duplicate registration prevention.

## 9. Installation and Setup
The project source code is available through GitHub repository.
The project can be cloned and opened in any compatible code editor.
The project uses HTML, CSS, JavaScript, Node.js, and MySQL and is not dependent on a specific development environment. 
The application is fully implemented and can be run locally after configuring the MySQL database and installing the required Node.js dependencies. 
