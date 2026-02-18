// Store all student data
let allStudents = [];

// Fetch and display students
function buildStudents() {
  fetch("https://cs571api.cs.wisc.edu/rest/s25/hw2/students", {
    headers: {
      "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
    }
  })
    .then(response => response.json())
    .then(data => {
      allStudents = data; // Save data globally
      document.getElementById("num-results").innerText = data.length; // Update results count
      displayStudents(data); // Show all students
    })
    .catch(err => console.error("Error fetching students:", err)); // Log errors
}

// Display student cards
function displayStudents(students) {
  const container = document.getElementById("students"); // Get container
  container.innerHTML = ""; // Clear previous entries
  container.className = "row"; // Set Bootstrap row class
  students.forEach(student => {
    const colDiv = document.createElement("div"); // Create column
    colDiv.className = "col-12 col-sm-12 col-md-6 col-lg-4 col-xl-3 mb-4"; // Bootstrap classes

    const nameEl = document.createElement("h2"); // Student name
    nameEl.textContent = student.name.first + " " + student.name.last;

    const majorEl = document.createElement("h3"); // Student major
    majorEl.textContent = student.major;

    const infoEl = document.createElement("p"); // Credits and WI info
    const wiText = student.fromWisconsin ? "is from Wisconsin" : "is NOT from Wisconsin";
    infoEl.textContent = student.name.first + " is taking " + student.numCredits + " credits and " + wiText + ".";

    const interestCountEl = document.createElement("p"); // Number of interests
    interestCountEl.textContent = "They have " + student.interests.length + " interests including...";

    const ulEl = document.createElement("ul"); // Interest list
    student.interests.forEach(interest => {
      const liEl = document.createElement("li"); // List item
      const aEl = document.createElement("a"); // Clickable interest
      aEl.href = "#";
      aEl.textContent = interest;
      aEl.style.color = "black"; // Set text color
      aEl.addEventListener("click", e => {
        document.getElementById("search-name").value = ""; // Clear name input
        document.getElementById("search-major").value = ""; // Clear major input
        document.getElementById("search-interest").value = e.target.innerText; // Set interest
        handleSearch(); // Re-run search
      });
      liEl.appendChild(aEl); // Add clickable interest
      ulEl.appendChild(liEl); // Add to list
    });

    colDiv.appendChild(nameEl); // Add name
    colDiv.appendChild(majorEl); // Add major
    colDiv.appendChild(infoEl); // Add info
    colDiv.appendChild(interestCountEl); // Add interest count
    colDiv.appendChild(ulEl); // Add interest list
    container.appendChild(colDiv); // Add column to row
  });
}

// Search and filter students
function handleSearch(e) {
  e?.preventDefault(); // Prevent page reload
  const nameSearch = document.getElementById("search-name").value.trim().toLowerCase(); // Get name input
  const majorSearch = document.getElementById("search-major").value.trim().toLowerCase(); // Get major input
  const interestSearch = document.getElementById("search-interest").value.trim().toLowerCase(); // Get interest input

  const filtered = allStudents.filter(student => {
    const fullName = (student.name.first + " " + student.name.last).toLowerCase(); // Full name
    const nameMatches = !nameSearch || fullName.includes(nameSearch); // Match name
    const majorMatches = !majorSearch || student.major.toLowerCase().includes(majorSearch); // Match major
    const interestMatches = !interestSearch || student.interests.some(i => i.toLowerCase().includes(interestSearch)); // Match interest
    return nameMatches && majorMatches && interestMatches; // All conditions
  });

  document.getElementById("num-results").innerText = filtered.length; // Update results count
  displayStudents(filtered); // Show filtered students
}

// Run on page load
buildStudents();

// Add search button listener
document.getElementById("search-btn").addEventListener("click", handleSearch);
