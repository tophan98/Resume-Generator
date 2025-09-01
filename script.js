// Add new work experience input
function addExperience() {
  let container = document.getElementById("experienceInputs");
  let div = document.createElement("div");
  div.innerHTML = `
    <input type="text" placeholder="Job Title, Company, Years">
    <button type="button" onclick="this.parentElement.remove()">Remove</button>
  `;
  container.appendChild(div);
}

// Add new education input
function addEducation() {
  let container = document.getElementById("educationInputs");
  let div = document.createElement("div");
  div.innerHTML = `
    <input type="text" placeholder="Degree, College, Year">
    <button type="button" onclick="this.parentElement.remove()">Remove</button>
  `;
  container.appendChild(div);
}

// Generate resume preview
function generateResume() {
  document.getElementById("namePreview").innerText = document.getElementById("nameInput").value || "Your Name";
  document.getElementById("emailPreview").innerText = document.getElementById("emailInput").value || "your.email@example.com";
  document.getElementById("phonePreview").innerText = document.getElementById("phoneInput").value || "+91 0000000000";
  document.getElementById("summaryPreview").innerText = document.getElementById("summaryInput").value || "Your professional summary will appear here.";

  // Skills
  let skills = document.getElementById("skillsInput").value.split(",");
  let skillsList = document.getElementById("skillsPreview");
  skillsList.innerHTML = "";
  skills.forEach(skill => {
    if(skill.trim() !== ""){
      let li = document.createElement("li");
      li.innerText = skill.trim();
      skillsList.appendChild(li);
    }
  });

  // Experience
  let expInputs = document.querySelectorAll("#experienceInputs input");
  let expList = document.getElementById("experiencePreview");
  expList.innerHTML = "";
  expInputs.forEach(exp => {
    if(exp.value.trim() !== ""){
      let li = document.createElement("li");
      li.innerText = exp.value.trim();
      expList.appendChild(li);
    }
  });

  // Education
  let eduInputs = document.querySelectorAll("#educationInputs input");
  let eduList = document.getElementById("educationPreview");
  eduList.innerHTML = "";
  eduInputs.forEach(edu => {
    if(edu.value.trim() !== ""){
      let li = document.createElement("li");
      li.innerText = edu.value.trim();
      eduList.appendChild(li);
    }
  });

  // Profile Picture
  let imageInput = document.getElementById("imageInput").files[0];
  if(imageInput){
    let reader = new FileReader();
    reader.onload = function(e){
      document.getElementById("imagePreview").src = e.target.result;
    }
    reader.readAsDataURL(imageInput);
  }
}

// Download PDF (WORKING)
function downloadPDF() {
  const resume = document.getElementById("resumePreview");
  const options = {
    margin: 0.5,
    filename: 'My_Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().set(options).from(resume).save();
}

// Toggle Theme
function toggleTheme() {
  document.body.classList.toggle("dark");
}
