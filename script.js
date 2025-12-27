const form = document.getElementById('studentForm');
const tableBody = document.querySelector('#studentTable tbody');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const email = document.getElementById('email').value.trim();
  const contact = document.getElementById('contact').value.trim();

  if (!name || !studentId || !email || !contact) {
    alert("All fields are required!");
    return;
  }

  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${name}</td>
    <td>${studentId}</td>
    <td>${email}</td>
    <td>${contact}</td>
    <td>
      <button onclick="editRow(this)">Edit</button>
      <button onclick="deleteRow(this)">Delete</button>
    </td>
  `;
  tableBody.appendChild(row);

  form.reset();
});

function deleteRow(button) {
  button.parentElement.parentElement.remove();
}

function editRow(button) {
  const row = button.parentElement.parentElement;
  document.getElementById('name').value = row.cells[0].innerText;
  document.getElementById('studentId').value = row.cells[1].innerText;
  document.getElementById('email').value = row.cells[2].innerText;
  document.getElementById('contact').value = row.cells[3].innerText;
  row.remove();
}
