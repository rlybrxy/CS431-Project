//A. Student management Search Student
const searchForm = document.getElementById("search-student");
const search_ID = document.getElementById("student-id");
const search_res = document.getElementById("student-results");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const studID = search_ID.value;
    const response = await fetch("/api/students/" + studID);
    const data = await response.json();
    if (response.ok) {
        search_res.textContent = "Student ID: " + data.StudentID + "\n" +  "First Name: " + data.FirstName + "\n" +
            "Last Name: " + data.LastName + "\n" + "Email: " + data.Email + "\n" + "Major: " + data.Major + "\n\n";
    }
    else {
        search_res.textContent = data.error || "Student not Found";
    }
});

//B. Student Management Add Student
const addForm = document.getElementById("add-student");
const add_ID = document.getElementById("add-student-id");
const add_firstName = document.getElementById("add-student-first-name");
const add_lastName = document.getElementById("add-student-last-name");
const add_email = document.getElementById("add-student-email");
const add_major = document.getElementById("add-student-major");

addForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const add_student_ID = add_ID.value;
    const add_student_firstName = add_firstName.value;
    const add_student_lastName = add_lastName.value;
    const add_student_email = add_email.value;
    const add_student_major = add_major.value;
    const response = await fetch("/api/students", {method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            StudentID: add_student_ID,
            FirstName: add_student_firstName,
            LastName: add_student_lastName,
            Email: add_student_email,
            Major: add_student_major})
    });
    if (response.ok) {
        alert("Student Added Successfully");
    }
    else {
        const data = await response.json();
        alert(data.error || "Failed To Add Student");
    }
});

//C. Update Student Info
const updateForm = document.getElementById("update-student");
const update_student_ID = document.getElementById("update-student-info");
const update_firstName = document.getElementById("first_name");
const update_lastName = document.getElementById("last_name");
const update_major = document.getElementById("major");

updateForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ID_update = update_student_ID.value;
    const firstName_update = update_firstName.value;
    const lastName_update = update_lastName.value;
    const major_update = update_major.value;
    const response = await fetch("/api/students/" + ID_update, {
        method: "PATCH", headers: {"Content-Type": "application/json"},
        body:JSON.stringify({FirstName: firstName_update, LastName: lastName_update,
            Major: major_update
        })
    });
    if (response.ok) {
        alert("Student Update Successfully");
    }
    else {
        const data = await response.json();
        alert(data.error || "Failed To Update");
    }
});

//A. Display Available Course
const res_course = document.getElementById("course-results");

async function Courses() {
    const response = await fetch("/api/courses");
    const data = await response.json();
    if (response.ok) {
        res_course.textContent = "";
        data.forEach((course) => {
            const c_ID = course.CourseID;
            const c_name = course.CourseName;
            const c_credit = course.Credits;
            res_course.textContent += "Course ID: " + c_ID + "\n" +
                "Course Name: " + c_name + "\n" +
                "Credits: " + c_credit + "\n\n"});
    }
    else {
        alert(data.error || "Failed To Load Courses");
    }
}
Courses();

//B. Display Available Sections
const res_section = document.getElementById("registration-section-id");

async function Sections() {
    const response = await fetch("/api/sections");
    const data = await response.json();
    if (response.ok) {
        data.forEach((section) => {
            const option = document.createElement("option");
            option.value = section.SectionID;
            option.textContent = section.CourseName + " | Section: " + section.SectionNumber +
                " | Semester: " + section.Semester + " | Year: " + section.Year;
            res_section.appendChild(option);
        });
    }
    else {
        alert(data.error || "Failed To Load Sections");
    }
}
Sections();

//C Register for Section
const registerForm = document.getElementById("registration-section");
const register_ID = document.getElementById("registration-student");

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ID = register_ID.value;
    const section_id = res_section.value;
    const response = await fetch("/api/registrations", {method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            StudentID: ID, SectionID: section_id
        })
    });
    if (response.ok) {
        alert("Student Registered Successfully");
    }
    else {
        const data = await response.json();
        alert(data.error || "Failed To Register Student");
    }
});

//A. Courses Taken by Student
const student_report_form = document.getElementById("student-course-report");
const student_ID_report= document.getElementById("student-report");
const student_report_res= document.getElementById("student-report-results");

student_report_form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ID = student_ID_report.value;
    const response = await fetch("/api/reports/student/" + ID);
    const data = await response.json();
    if (response.ok) {
        student_report_res.textContent = "";
        if(data.length === 0) {
            alert("No courses found for student");
        }
        data.forEach((course) => {
            student_report_res.textContent += "Registration ID: " + course.RegistrationID + "\n" +
                "Student ID: " + course.StudentID + "\n" +
                "First Name: " + course.FirstName + "\n" + "Last Name: " + course.LastName + "\n" +
                "Course ID: " + course.CourseID + "\n" + "Course Name: " + course.CourseName + "\n" +
                "Credits: " +  course.Credits + "\n" + "Section ID: " + course.SectionID + "\n" +
                "Section Number: " + course.SectionNumber + "\n" + "Semester: " + course.Semester + "\n" +
                "Year: " + course.Year + "\n" + "Registration Date: " + course.RegistrationDate + "\n" +
                "Final Grade: " + course.FinalGrade + "\n\n";
        });
    }
    else {
        alert(data.error || "Failed To Load Student Report");
    }
});

//B. Student Enrolled in a Section
const section_report_form = document.getElementById("course-section-report");
const section_id_report = document.getElementById("section-report");
const section_report_res = document.getElementById("section-report-results");
section_report_form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ID = section_id_report.value;
    const response = await fetch("/api/reports/section/" + ID);
    const data = await response.json();
    if (response.ok) {
        section_report_res.textContent = "";
        if(data.length === 0) {
            alert("No students enrolled in this section");
        }
        data.forEach((student) => {
            section_report_res.textContent += "Registration ID: " + student.RegistrationID + "\n" +
                "Section ID: " + student.SectionID + "\n" +
                "Course ID: " + student.CourseID + "\n" + "Course Name: " + student.CourseName + "\n" +
                "Student ID: " + student.StudentID + "\n" + "First Name: " + student.FirstName + "\n" +
                "Last Name: " + student.LastName + "\n" + "Email: " + student.Email + "\n" +
                "Registration Date: " + student.RegistrationDate + "\n" +
                "Final Grade: " + student.FinalGrade + "\n\n";
        });
    }
    else {
        alert(data.error || "Failed To Load Section Report");
    }
});

//C. Sections Taught by Instructors
const instructor_report_form = document.getElementById("section-instructor-report");
const instructor_id_report = document.getElementById("section-instructor");
const instructor_report_res = document.getElementById("section-instructor-results");

instructor_report_form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ID = instructor_id_report.value;
    const response = await fetch("/api/reports/instructor/" + ID);
    const data = await response.json();
    if (response.ok) {
        instructor_report_res.textContent = "";
        if(data.length === 0) {
            alert("No sections found for Instructor");
        }
        data.forEach((instructor) => {
            instructor_report_res.textContent += "Instructor ID: " + instructor.InstructorID + "\n" +
                "First Name: " + instructor.FirstName + "\n" + "Last Name: " + instructor.LastName + "\n" +
                "Section ID: " + instructor.SectionID + "\n" + "Section Number: " + instructor.SectionNumber + "\n" +
                "Course ID: " + instructor.CourseID + "\n" + "Course Name: " + instructor.CourseName + "\n" +
                "Semester: " + instructor.Semester + "\n" + "Year: " + instructor.Year + "\n\n";
        });
    }
    else {
        alert(data.error || "Failed To Load Instructor Report");
    }
});

//D. Record or Update Final Grade
const grade_form = document.getElementById("final-grade-report");
const grade_registration_ID = document.getElementById("final-grade-registration");
const input_grade = document.getElementById("final-grade");
const grade_results = document.getElementById("final-grade-results");

grade_form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const ID = grade_registration_ID.value;
    const grade = input_grade.value;
    const response = await fetch(("/api/registrations/" + ID + "/grade"), {
        method: "PATCH",  headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            FinalGrade: grade})
    });
    if (response.ok) {
        alert("Final Grade Updated Successfully");
    }
    else {
        const data = await response.json();
        alert(data.error ||"Failed To Update Final Grade");
    }
});

//E. Enrollment Summary Report
const enrollment_button = document.getElementById("enrollment-summary");
const res_enrollment = document.getElementById("enrollment-results");

enrollment_button.addEventListener("click", async () => {
    const response = await fetch("/api/sections");
    const data = await response.json();
    if (response.ok) {
        res_enrollment.textContent = "";
        if(data.length === 0) {
            alert("No Sections Found");
        }
        data.forEach((section) => {
            res_enrollment.textContent += "Section ID: " + section.SectionID + "\n" +
                "Course ID: " + section.CourseID + "\n" + "Course Name: " + section.CourseName + "\n" +
                "Section Number: " + section.SectionNumber + "\n" + "Semester: " + section.Semester + "\n" +
                "Year: " + section.Year + "\n" + "Total Students Enrolled: " + section.Enrolled + "\n\n";
        })

    }
    else {
        alert(data.error || "Failed To Load Enrollment Report");
    }
})

//A. Navigation
const student_button = document.getElementById("students");
const registration_button = document.getElementById("registration");
const report_button = document.getElementById("reports");
const student_section = document.querySelector(".student-management");
const registration_section = document.querySelector(".course-registration");
const report_section = document.querySelector(".report");

student_button.addEventListener("click", () => {
    student_section.hidden = false;
    registration_section.hidden = true;
    report_section.hidden = true;
});

registration_button.addEventListener("click", () => {
    student_section.hidden = true;
    registration_section.hidden = false;
    report_section.hidden = true;
});

report_button.addEventListener("click", () => {
   student_section.hidden = true;
   registration_section.hidden = true;
   report_section.hidden = false;
});
student_section.hidden = false;
registration_section.hidden = true;
report_section.hidden = true;