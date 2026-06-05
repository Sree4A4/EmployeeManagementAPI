const API_URL = "https://localhost:44352/v1/api/EmployeeDetails";
const API_POST = "https://localhost:44352/v1/api/Employee"; 
    
    // Parse query string variables out of the current URL string
    const urlParams = new URLSearchParams(window.location.search);
    const employeeId = urlParams.get('id'); // Will return the string ID or null

    document.addEventListener("DOMContentLoaded", async () => {
        // If an ID exists in URL, we are EDITING an existing record
        if (employeeId) {
            document.getElementById("formTitle").innerText = "Edit Employee Details";
            
            // Fetch the specific record from API database
            const response = await fetch(`${API_URL}/${employeeId}`);
            if (response.ok) {
                const emp = await response.json();
                // Prefill form inputs with data values
                document.getElementById("name").value = emp.name;
                document.getElementById("email").value = emp.email;
                document.getElementById("department").value = emp.department;
                document.getElementById("salary").value = emp.salary;
            }
        }
    });

    // Handle form submissions
    document.getElementById("employeeForm").addEventListener("submit", async (e) => {
        e.preventDefault();

        const employeeData = {
            id: employeeId ? parseInt(employeeId) : 0,
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            department: document.getElementById("department").value,
            salary: parseFloat(document.getElementById("salary").value)
        };

        if (!employeeId) {
            // POST Request (Create)
            await fetch(API_POST, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(employeeData)
            });
        } else {
            // PUT Request (Update)
            await fetch(`${API_POST}/${employeeId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(employeeData)
            });
        }

        // 🌟 RETURN BACK TO HOME PAGE AUTO-MAGICALLY
        window.location.href = "index.html"; 
    });