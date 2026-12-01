console.log("Linked");

// Get variables
const form = document.getElementById("review");
const username = document.getElementById("uName");
const email = document.getElementById("email");
const validation = document.getElementById("validation");
const nError = document.getElementById("nameError");
const eError = document.getElementById("emailError");

// Email pattern
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reusable validation functions
function vName() {
  if (username.value.trim() === "") {
    nError.textContent = "Please enter a name in the name field.";
    return false;
  }
  nError.textContent = "";
  return true;
}

function vEmail() {
  const emailVal = email.value.trim();
  if (emailVal === "") {
    eError.textContent = "Please enter an email in the email field.";
    return false;
  } else if (!emailPattern.test(emailVal)) {
    eError.textContent = "Your email formatting is incorrect.";
    return false;
  }
  eError.textContent = "";
  return true;
}

// Blur event listeners
username.addEventListener("blur", vName);
email.addEventListener("blur", vEmail);

// Submit event listener
form.addEventListener("submit", function(event) {
  event.preventDefault(); // Stops page refresh

  //run validation
  const uNameValid = vName();
  const emailValid = vEmail();

  // Stop here if either check failed
  if (!uNameValid || !emailValid) {
    validation.innerHTML = ""; // Clear any previous submission
    return;
  }

  // Form variables
  const uName = username.value;
  const em = email.value;
  const mP = document.getElementById("mainPage").value;
  const sP = document.getElementById("settingsPage").value;
  const QQ = document.getElementById("qandq").value;

  // Print form results on screen
  validation.innerHTML = `
    <h3>Your submission:</h3>
    <p><strong>First Name:</strong> ${uName}</p>
    <p><strong>Email:</strong> ${em}</p>
    <p><strong>Marketing Emails?:</strong> ${mP}</p>
    <p><strong>How you discovered us:</strong> ${sP}</p>
    <p><strong>Other:</strong> ${QQ}</p>
  `;
});
