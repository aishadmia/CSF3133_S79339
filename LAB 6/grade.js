// ========================================
// CSF3133 - WEB DEVELOPMENT
// LAB EXERCISE 6 - PROBLEM B
// STUDENT GRADE CALCULATOR
// ========================================


// ========================================
// PART 1: ERROR IDENTIFICATION
// ========================================


// Error 1 (grade.html, Line 9):
// The onsubmit event does not return the function result.
// This causes the form to submit and reload the page.
// Correction:
// onsubmit="return checkMark()"


// Error 2 (grade.html, Line 17):
// The function name showtable() is incorrect because
// JavaScript function names are case-sensitive.
// Correction:
// showTable()


// Error 3 (grade.html, Line 19):
// The external JavaScript filename is incorrect.
// The HTML refers to grades.js instead of grade.js.
// Correction:
// <script src="grade.js"></script>


// Error 4 (grade.js, Line 5):
// The assignment operator (=) is used instead of
// a comparison operator to validate the name.
// Correction:
// if (name === "")


// Error 5 (grade.js, Line 9):
// The function isNan() is incorrectly written.
// JavaScript is case-sensitive.
// Correction:
// isNaN(mark)


// Error 6 (grade.js, Line 14):
// The logical AND operator (&&) is incorrect.
// A mark cannot be below 0 and above 100 simultaneously.
// Correction:
// if (mark < 0 || mark > 100)


// Error 7 (grade.js, Line 28):
// getElementByID() uses incorrect capitalization.
// Correction:
// document.getElementById("result")


// Error 8 (grade.js, Line 30):
// The CSS property colour is invalid in JavaScript.
// Correction:
// style.color


// Error 9 (grade.js, Line 31):
// Returning true allows the form to submit and reload
// the page, causing the grade result to disappear.
// Correction:
// return false;


// Error 10 (grade.js, Line 38):
// The loop starts from index 1 instead of index 0.
// This skips the first grade, which is Grade A.
// Correction:
// for (let i = 0; i < grades.length; i++)


// Error 11 (grade.js, Line 42):
// The innerHtml property uses incorrect capitalization.
// Correction:
// innerHTML



// ========================================
// CHECK STUDENT MARK AND CALCULATE GRADE
// ========================================

function checkMark() {

    // Retrieve the student name and mark.
    let name = document.forms["gradeForm"]["name"]
        .value.trim();

    let mark = document.forms["gradeForm"]["mark"]
        .value.trim();


    // ====================================
    // VALIDATION 1: EMPTY NAME
    // ====================================

    if (name === "") {

        alert("Name must be filled out.");

        return false;

    }


    // ====================================
    // VALIDATION 2: EMPTY MARK
    // ====================================

    if (mark === "") {

        alert("Mark field cannot be empty.");

        return false;

    }


    // ====================================
    // VALIDATION 3: NON-NUMERIC MARK
    // ====================================

    if (isNaN(mark) || !Number.isFinite(Number(mark))) {

        alert("Please enter a valid numeric value.");

        return false;

    }


    // Convert the input string into a number.
    mark = Number(mark);


    // ====================================
    // VALIDATION 4: MARK OUT OF RANGE
    // ====================================

    if (mark < 0 || mark > 100) {

        alert("Mark must be between 0 and 100.");

        return false;

    }


    // ====================================
    // CALCULATE STUDENT GRADE
    // ====================================

    let grade;
    let color;


    // Grade A: 80 to 100

    if (mark >= 80) {

        grade = "A";

        color = "green";

    }


    // Grade B: 65 to below 80

    else if (mark >= 65) {

        grade = "B";

        color = "green";

    }


    // Grade C: 50 to below 65

    else if (mark >= 50) {

        grade = "C";

        color = "orange";

    }


    // Grade F: 0 to below 50

    else {

        grade = "F";

        color = "red";

    }


    // ====================================
    // DISPLAY GRADE RESULT
    // ====================================

    // Escape special HTML characters in the student name.
    const safeName = name
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");


    // Display the student name and grade.
    document.getElementById("result").innerHTML =
        safeName + " got grade " + grade;


    // Change the result colour according to the grade.
    document.getElementById("result").style.color =
        color;


    // ====================================
    // DISPLAY DATE AND TIME
    // ====================================

    const checkedDate = new Date();

    document.getElementById("checkedTime").innerHTML =
        "Checked on: " + checkedDate.toLocaleString();


    // Prevent form submission and page reload.
    return false;

}



// ========================================
// GENERATE RANDOM MARK
// ========================================

function randomMark() {

    // Generate a random whole number from 0 to 100.
    const randomNumber = Math.floor(Math.random() * 101);


    // Display the generated number in the mark field.
    document.getElementById("mark").value =
        randomNumber;

}



// ========================================
// DISPLAY GRADE TABLE
// ========================================

function showTable() {

    // Store all grades in an array.
    let grades = ["A", "B", "C", "F"];


    // Store all grade ranges in another array.
    let ranges = ["80-100", "65-79", "50-64", "0-49"];


    // Create the table structure and header.
    let tableHTML = "<table>";

    tableHTML += "<thead>";

    tableHTML += "<tr>";

    tableHTML += "<th>Grade</th>";

    tableHTML += "<th>Mark Range</th>";

    tableHTML += "</tr>";

    tableHTML += "</thead>";

    tableHTML += "<tbody>";


    // Generate table rows using a for loop.
    // Start at index 0 so all four grades are displayed.

    for (let i = 0; i < grades.length; i++) {

        tableHTML += "<tr>";

        tableHTML += "<td>" + grades[i] + "</td>";

        tableHTML += "<td>" + ranges[i] + "</td>";

        tableHTML += "</tr>";

    }


    // Close the table structure.
    tableHTML += "</tbody>";

    tableHTML += "</table>";


    // Display the generated table.
    document.getElementById("tableContainer").innerHTML =
        tableHTML;

}