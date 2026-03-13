//Abner Dos Santos Almeida 76030
// Array of objects named arrStudents with 10 records
const arrStudents = [
  { firstName: "John", lastName: "Smith", email: "john.smith@email.com", grade: "A" },
  { firstName: "Emma", lastName: "Brown", email: "emma.brown@email.com", grade: "B+" },
  { firstName: "Liam", lastName: "Wilson", email: "liam.wilson@email.com", grade: "A-" },
  { firstName: "Olivia", lastName: "Taylor", email: "olivia.taylor@email.com", grade: "B" },
  { firstName: "Noah", lastName: "Anderson", email: "noah.anderson@email.com", grade: "C+" },
  { firstName: "Ava", lastName: "Thomas", email: "ava.thomas@email.com", grade: "A" },
  { firstName: "Mason", lastName: "Moore", email: "mason.moore@email.com", grade: "B-" },
  { firstName: "Sophia", lastName: "Martin", email: "sophia.martin@email.com", grade: "A+" },
  { firstName: "Lucas", lastName: "Lee", email: "lucas.lee@email.com", grade: "C" },
  { firstName: "Isabella", lastName: "Clark", email: "isabella.clark@email.com", grade: "B+" }
];

// Create table
const table = document.createElement("table");
table.border = "1";

// Create table header
const headerRow = document.createElement("tr");
const headers = ["First Name", "Last Name", "Email", "Grade"];

headers.forEach(headerText => {
  const th = document.createElement("th");
  th.textContent = headerText;
  headerRow.appendChild(th);
});

table.appendChild(headerRow);

// Use forEach() to create table rows
arrStudents.forEach(student => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${student.firstName}</td>
    <td>${student.lastName}</td>
    <td>${student.email}</td>
    <td>${student.grade}</td>
  `;

  table.appendChild(row);
});

// Append table to the div
document.getElementById("studentsTable").appendChild(table);
