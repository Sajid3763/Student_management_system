const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const rollNo = document.getElementById("rollNo").value;
    const department = document.getElementById("department").value;

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = name;

    const rollCell = document.createElement("td");
    rollCell.textContent = rollNo;

    const departmentCell = document.createElement("td");
    departmentCell.textContent = department;

    const actionCell = document.createElement("td");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function() {
        row.remove();
    });

    actionCell.appendChild(deleteButton);

    row.appendChild(nameCell);
    row.appendChild(rollCell);
    row.appendChild(departmentCell);
    row.appendChild(actionCell);

    studentList.appendChild(row);

    studentForm.reset();
});