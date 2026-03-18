let form = document.getElementById("studentform");                      //for single value 
let nameInput = document.getElementById("username");
let emailInput = document.getElementById("email");
let departmentSelect = document.getElementById("Department");
let genderRadios = document.querySelectorAll('input[name="Gender"]');   //for multiple values checking like buttons,checkboxes
let skillCheckboxes = document.querySelectorAll('input[name="Skills"]');
let addressInput = document.getElementById("Address");
let tableBody = document.getElementById("tableBody");
let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let addressError = document.getElementById("addressError");
let students = [];
let editIndex = -1;

// Name Validation
nameInput.addEventListener("blur", function () {
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required";
    } else if (nameInput.value.trim().length >= 10) {
        nameError.textContent = "Enter below 10 letters only";
    } else {
        nameError.textContent = "";
    }
});

// Email Validation
emailInput.addEventListener("blur", function () {
    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(emailInput.value)) {    
        emailError.textContent = "Enter valid email";
    } else {
        emailError.textContent = "";
    }
});


form.addEventListener("submit", function (event) {       //submit event creation
    event.preventDefault();                              //stops page refresh
    let nameValue = nameInput.value.trim();
    let emailValue = emailInput.value.trim();
    let departmentValue = departmentSelect.value;
    let addressValue = addressInput.value.trim();
    let genderValue = "";                      
    genderRadios.forEach((radio) => {                   //traversing and stroring the valid values
        if (radio.checked) {
            genderValue = radio.value;
        }
    });
    let skillsArray = [];                               //traversing and storing the cjecked values in array
    skillCheckboxes.forEach((checkbox) => {
        if (checkbox.checked) {
            skillsArray.push(checkbox.value);
        }
    });

    if (                                                //validation if all the fields are empty give alert
        nameValue === "" ||
        emailValue === "" ||
        genderValue === "" ||
        skillsArray.length === 0 ||
        addressValue === ""
    ) {
        document.getElementById("nameError").textContent =
        nameValue === "" ? "Name is required" : "";

        document.getElementById("emailError").textContent =
        emailValue === "" ? "Email is required" : "";

        document.getElementById("addressError").textContent =
        addressValue === "" ? "Address is required" : "";
        return;
    }

    let studentData = {                                 //student object creation 
        name: nameValue,
        email: emailValue,
        department: departmentValue,
        gender: genderValue,
        skills: skillsArray,
        address: addressValue
    };

    if (editIndex === -1) {                            //if the data is entered first time and submitted push 
        students.push(studentData);
    } else {
        students[editIndex] = studentData;             //if the data which is already stored and then we edit it we assign new data to old place and make it -1 back.
        editIndex = -1;
    }

    renderTable();                                    //this updates UI
    form.reset();                                     //cleares all inputs
    submitBtn.disabled = true;
});

form.addEventListener("reset", function () {

    // Clear error messages
    nameError.textContent = "";
    emailError.textContent = "";
    addressError.textContent = "";

    // Disable submit button again
    submitBtn.disabled = true;

});
                                                      //it is used to clear data when it is refreshed in the table
function renderTable() {
    tableBody.innerHTML = "";

    students.forEach((student, index) => {
        let row = document.createElement("tr");      //creates rows of table dynamically 
                                                     //inserting elements into the row
        row.innerHTML = `
            <td>${student.name}</td>                          
            <td>${student.email}</td>
            <td>${student.department}</td>
            <td>${student.gender}</td>
            <td>${student.skills.join(", ")}</td>
            <td>${student.address}</td>
            <td>
                <button onclick="editStudent(${index})">Edit</button>
                <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}


function deleteStudent(index) {
    students.splice(index, 1);                         //Removes one element at given index.
    renderTable();                                     //Re-render table.
}


function editStudent(index) {
    let student = students[index];

    nameInput.value = student.name;
    emailInput.value = student.email;
    departmentSelect.value = student.department;
    addressInput.value = student.address;

    genderRadios.forEach((radio) => {
        radio.checked = radio.value === student.gender;
    });

    skillCheckboxes.forEach((checkbox) => {
        checkbox.checked = student.skills.includes(checkbox.value);
    });

    editIndex = index;
}

let sform = document.getElementById("studentform");
let submitBtn = document.getElementById("submitBtn");

function checkFormValidity() {
    if (sform.checkValidity()) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

// Listen for input changes
form.addEventListener("input", checkFormValidity);