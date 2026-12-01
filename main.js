class Student {

    // Private Fields
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    // Constructor
    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("Student name is required");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Validation Method
    validateGrade(value, fieldName) {

        if (value === "" || value === null || value === undefined) {
            throw new Error(fieldName + " is required");
        }

        const number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(fieldName + " must be between 0 and 100");
        }

        return number;
    }

    // Setters
    set grade1(value) {
        this.#grade1 = this.validateGrade(value, "Grade 1");
    }

    set grade2(value) {
        this.#grade2 = this.validateGrade(value, "Grade 2");
    }

    set grade3(value) {
        this.#grade3 = this.validateGrade(value, "Grade 3");
    }

    set attendance(value) {
        this.#attendance = this.validateGrade(value, "Attendance");
    }

    // Getters
    get grades() {
        return [this.#grade1, this.#grade2, this.#grade3];
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }

}
// ==========================
// 2. Students List
// ==========================

let studentsList = [];

// ==========================
// 3. Get HTML Elements
// ==========================

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const graceBtn = document.getElementById("graceBtn");

const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");

const studentsTableBody = document.getElementById("studentsTableBody");
const emptyStudents = document.getElementById("emptyStudents");
const graceReport = document.getElementById("graceReport");

const totalStudents = document.getElementById("totalStudents");
const addedStudents = document.getElementById("addedStudents");
const overallAverage = document.getElementById("overallAverage");
const graceStudents = document.getElementById("graceStudents");

const clearFormBtn = document.getElementById("clearFormBtn");

// ==========================
// 4. Clear Form
// ==========================

function clearForm() {
    studentName.value = "";
    grade1.value = "";
    grade2.value = "";
    grade3.value = "";
    attendance.value = "";
}

// ==========================
// 5. Update Statistics
// ==========================

function updateStatistics() {

    totalStudents.textContent = studentsList.length;
    addedStudents.textContent = studentsList.length;

    if (studentsList.length === 0) {
        overallAverage.textContent = "0";
        return;
    }

    const total = studentsList.reduce(
        (sum, student) => sum + student.average, 0
    );

    overallAverage.textContent =
        (total / studentsList.length).toFixed(2);
}

// ==========================
// 6. Display Students
// ==========================

function displayStudents() {

    studentsTableBody.innerHTML = "";

    emptyStudents.style.display =
        studentsList.length === 0 ? "block" : "none";

    studentsList.forEach((student, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.grades[0]}</td>
            <td>${student.grades[1]}</td>
            <td>${student.grades[2]}</td>
            <td>${student.attendance}%</td>
            <td>${student.average.toFixed(2)}</td>
        `;

        studentsTableBody.appendChild(row);
    });
}

// ==========================
// 7. Add Student
// ==========================

addStudentBtn.onclick = function () {

    try {

        errorMessage.style.display = "none";
        successMessage.style.display = "none";

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();
        updateStatistics();
        clearForm();

        successMessage.textContent =
            "تمت إضافة الطالب بنجاح";

        successMessage.style.display = "block";

    } catch (error) {

        errorMessage.textContent = error.message;
        errorMessage.style.display = "block";
    }
};

// ==========================
// 8. Grace Committee
// ==========================

graceBtn.onclick = function () {

    const strugglingStudents = studentsList.filter(
        student =>
            student.average >= 40 &&
            student.average <= 49
    );

    const updatedAverages = strugglingStudents.map(
        student => student.average + 5
    );

    const totalAfterGrace = updatedAverages.reduce(
        (sum, average) => sum + average, 0
    );

    const generalAverage =
        strugglingStudents.length > 0
            ? totalAfterGrace / strugglingStudents.length
            : 0;

    graceStudents.textContent = strugglingStudents.length;

    if (strugglingStudents.length === 0) {

        graceReport.innerHTML = `
            <h5>تقرير لجنة الرأفة</h5>
            <p>لا يوجد طلاب متعثرون حاليًا.</p>
        `;

        return;
    }

    const studentsNames = strugglingStudents.map(
        (student, index) => `
            <li>
                ${student.name} -
                المتوسط بعد الرأفة:
                ${updatedAverages[index].toFixed(2)}
            </li>
        `
    ).join("");

    graceReport.innerHTML = `
        <h5>التقرير النهائي للجنة الرأفة</h5>

        <p>
            عدد الطلاب المتعثرين:
            ${strugglingStudents.length}
        </p>

        <h6>أسماء الطلاب:</h6>

        <ul>
            ${studentsNames}
        </ul>

        <h6>
            المتوسط العام بعد الرأفة:
            ${generalAverage.toFixed(2)}
        </h6>
    `;
};

// ==========================
// 9. Clear Button
// ==========================

clearFormBtn.onclick = function () {

    clearForm();

    errorMessage.style.display = "none";
    successMessage.style.display = "none";
};
alter("javescript is working");