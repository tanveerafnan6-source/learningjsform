// Form Reference
const studentForm = document.getElementById("studentForm");

// Output Reference
const studentList = document.getElementById("studentList");

// Array to Store Students
let studentsArray = [];


// =========================================
// Form Submit Event
// =========================================

studentForm.addEventListener("submit", function(event){

    // Prevent Page Reload
    event.preventDefault();

    // Clear Previous Errors
    clearErrors();

    // Get Input Values
    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const course = document.getElementById("course").value;

    const message = document.getElementById("message").value.trim();

    // Gender
    const genderInput = document.querySelector('input[name="gender"]:checked');

    const gender = genderInput ? genderInput.value : "";

    // Hobbies
    const hobbyInputs = document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked');

    let hobbies = [];

    hobbyInputs.forEach(function(hobby){

        hobbies.push(hobby.value);

    });

    // Validation Variable
    let isValid = true;

    // =========================================
    // Full Name Validation
    // =========================================

    if(fullName === ""){

        showError("fullName", "Full Name is required");

        isValid = false;
    }

    // =========================================
    // Email Validation
    // =========================================

    if(email === ""){

        showError("email", "Email Address is required");

        isValid = false;

    }else if(!validateEmail(email)){

        showError("email", "Enter valid email address");

        isValid = false;
    }

    // =========================================
    // Password Validation
    // =========================================

    if(password.length < 6){

        showError("password", "Password must be at least 6 characters");

        isValid = false;
    }

    // =========================================
    // Confirm Password Validation
    // =========================================

    if(confirmPassword !== password){

        showError("confirmPassword", "Passwords do not match");

        isValid = false;
    }

    // =========================================
    // Phone Validation
    // =========================================

    const phonePattern = /^03[0-9]{9}$/;

    if(!phonePattern.test(phone)){

        showError("phone", "Enter valid Pakistani phone number");

        isValid = false;
    }

    // =========================================
    // Gender Validation
    // =========================================

    if(gender === ""){

        document.querySelectorAll(".error")[5].innerText = "Select gender";

        isValid = false;
    }

    // =========================================
    // Course Validation
    // =========================================

    if(course === ""){

        document.querySelectorAll(".error")[6].innerText = "Select course";

        isValid = false;
    }

    // =========================================
    // Hobbies Validation
    // =========================================

    if(hobbies.length === 0){

        document.querySelectorAll(".error")[7].innerText = "Select at least one hobby";

        isValid = false;
    }

    // =========================================
    // Message Validation
    // =========================================

    if(message === ""){

        showError("message", "Message field cannot be empty");

        isValid = false;
    }

    // Stop Submission if Invalid
    if(!isValid){

        return;
    }

    // =========================================
    // Create Student Object
    // =========================================

    const studentObject = {

        fullName,
        email,
        phone,
        gender,
        course,
        hobbies,
        message

    };

    // Store in Array
    studentsArray.push(studentObject);

    console.log(studentsArray);

    // Display Data
    displayStudents();

    // Reset Form
    studentForm.reset();

});


// =========================================
// Display Students Function
// =========================================

function displayStudents(){

    studentList.innerHTML = "";

    studentsArray.forEach(function(student){

        studentList.innerHTML += `

            <div class="student-card">

                <p><strong>Name:</strong> ${student.fullName}</p>

                <p><strong>Email:</strong> ${student.email}</p>

                <p><strong>Phone:</strong> ${student.phone}</p>

                <p><strong>Gender:</strong> ${student.gender}</p>

                <p><strong>Course:</strong> ${student.course}</p>

                <p><strong>Hobbies:</strong> ${student.hobbies.join(", ")}</p>

                <p><strong>About:</strong> ${student.message}</p>

            </div>

        `;
    });

}


// =========================================
// Show Error Function
// =========================================

function showError(id, message){

    const inputField = document.getElementById(id);

    inputField.nextElementSibling.innerText = message;

}


// =========================================
// Clear Errors Function
// =========================================

function clearErrors(){

    const allErrors = document.querySelectorAll(".error");

    allErrors.forEach(function(error){

        error.innerText = "";

    });

}


// =========================================
// Email Validation Function
// =========================================

function validateEmail(email){

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}