// Load existing data from session storage (temporary database)
let students = JSON.parse(sessionStorage.getItem("students")) || [];

// ADD STUDENT FUNCTION
document.getElementById("studentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let student = {
        name: document.getElementById("name").value,
        branch: document.getElementById("branch").value,
        skills: document.getElementById("skills").value,
        internship: document.getElementById("internship").value,
        certificate: document.getElementById("certificate").value
    };

    // Add to array
    students.push(student);

    // Save temporarily in browser
    sessionStorage.setItem("students", JSON.stringify(students));

    // Clear form after adding
    document.getElementById("studentForm").reset();

    // Reload page after adding
    location.reload();
});


// SEARCH FUNCTION (Only show when searched)
function searchStudent() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase();
    let resultDiv = document.getElementById("results");

    resultDiv.innerHTML = "";

    // Filter students by name OR skills
    let filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue) ||
        student.skills.toLowerCase().includes(searchValue)
    );

    if(filteredStudents.length === 0){
        resultDiv.innerHTML = "<p>No student found 😢</p>";
        return;
    }

    // Show results
    filteredStudents.forEach(student => {
        resultDiv.innerHTML += `
        <div class="card">
            <h3>${student.name}</h3>
            <p><b>Branch:</b> ${student.branch}</p>
            <p><b>Skills:</b> ${student.skills}</p>
            <p><b>Internship:</b> ${student.internship}</p>
            <p><b>Certificates:</b> ${student.certificate}</p>
        </div>
        `;
    });
}