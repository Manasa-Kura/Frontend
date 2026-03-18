// ---------- Select DOM Elements ----------

const form = document.querySelector("form");
const taskNameInput = document.getElementById("taskname");
const descriptionInput = document.getElementById("description");
const prioritySelect = document.getElementById("priority");
const dueDateInput = document.getElementById("duedate");
const statusCheckboxes = document.querySelectorAll('input[type="checkbox"]');
const tableBody = document.getElementById("tableBody");

// ---------- Global Variables ----------

let tasks = [];
let editIndex = -1;


// ---------- Allow Only One Status Checkbox ----------

statusCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", function () {
        if (this.checked) {
            statusCheckboxes.forEach(cb => {
                if (cb !== this) cb.checked = false;
            });
        }
    });
});


// ---------- Submit Event ----------

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = taskNameInput.value.trim();
    const description = descriptionInput.value.trim();
    const priority = prioritySelect.value;
    const dueDate = dueDateInput.value.trim();

    let status = "";
    statusCheckboxes.forEach(cb => {
        if (cb.checked) {
            status = cb.value;
        }
    });

    // ---------- Validation ----------

    if (title === "" || dueDate === "" || status === "") {
        alert("Please fill all required fields.");
        return;
    }

    const task = {
        title,
        description,
        priority,
        dueDate,
        status
    };

    // ---------- Add or Update ----------

    if (editIndex === -1) {
        tasks.push(task);
    } else {
        tasks[editIndex] = task;
        editIndex = -1;
    }

    renderTable();
    form.reset();
});


// ---------- Render Table ----------

function renderTable() {
    tableBody.innerHTML = "";

    tasks.forEach((task, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${task.title}</td>
            <td>${task.description}</td>
            <td>${task.priority}</td>
            <td>${task.dueDate}</td>
            <td>${task.status}</td>
            <td>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}


// ---------- Delete Task ----------

function deleteTask(index) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks.splice(index, 1);
        renderTable();
    }
}


// ---------- Edit Task ----------

function editTask(index) {
    const task = tasks[index];

    taskNameInput.value = task.title;
    descriptionInput.value = task.description;
    prioritySelect.value = task.priority;
    dueDateInput.value = task.dueDate;

    statusCheckboxes.forEach(cb => {
        cb.checked = cb.value === task.status;
    });

    editIndex = index;
}