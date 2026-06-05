const API_URL = "https://localhost:44352/v1/api/EmployeeDetails";
const API_DELETE = "https://localhost:44352/v1/api/Employee"; 

    document.addEventListener("DOMContentLoaded", fetchEmployees);

    async function fetchEmployees() {
        try {
            const response = await fetch(API_URL);
            const employees = await response.json();
            const tableBody = document.getElementById("employeeTableBody");
            tableBody.innerHTML = ""; 

            employees.forEach(emp => {
                const row = `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.email}</td>
                        <td>${emp.department}</td>
                        <td>
                            <div class="actions-cell">
                                <a href="form.html?id=${emp.id}" class="btn-edit">Edit</a>
                                <button class="btn-delete" onclick="deleteEmployee(${emp.id})">Delete</button>
                            </div>
                        </td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });
        } catch (error) {
            console.error("Error loading employees:", error);
        }
    }

    async function deleteEmployee(id) {
        if (confirm("Are you sure you want to permanently delete this employee record?")) {
            await fetch(`${API_DELETE}/${id}`, { method: "DELETE" });
            fetchEmployees(); // Refresh dashboard data table
        }
    }